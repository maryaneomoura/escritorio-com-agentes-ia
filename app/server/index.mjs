import {createServer} from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import {resolve, extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../',import.meta.url));
try {process.loadEnvFile(resolve(root,'.env'));} catch(e) {if(e.code!=='ENOENT') throw e;}
const {createReader, getSnapshot} = await import('./paperclip.mjs');
const dev = process.argv.includes('--dev');
const vite = dev ? await (await import('vite')).createServer({root,server:{middlewareMode:true},appType:'spa'}) : null;
const read = createReader();
const {createStore}=await import('./operations.mjs');
const operations=createStore(resolve(root,'data/operations.json'));
const {createTaskLinker}=await import('./commercial-tasks.mjs');
const linkTask=createTaskLinker({store:operations});
let cached, inFlight;
const server = createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  // Bind only to loopback and reject foreign Host/Origin headers.
  const host=req.headers.host?.split(':')[0];
  if (!['localhost','127.0.0.1'].includes(host)) {res.writeHead(403);res.end();return;}
  if(req.headers.origin && ![`http://localhost:${server.address().port}`,`http://127.0.0.1:${server.address().port}`].includes(req.headers.origin)) {res.writeHead(403);res.end();return;}
  if(req.url==='/operations-api/state'&&req.method==='GET'){
    res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');
    try{res.end(JSON.stringify(await operations.read()));}catch{res.writeHead(500);res.end(JSON.stringify({error:'Não foi possível ler a base comercial local.'}));}return;
  }
  if(['/operations-api/command','/operations-api/task'].includes(req.url)&&req.method==='POST'){
    res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');
    if(!req.headers.origin||!req.headers['content-type']?.startsWith('application/json')){res.writeHead(403);res.end();return;}
    try{let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>65536)throw new Error('Comando muito grande.');}
      const input=JSON.parse(body);if(input.type==='linkTask')throw new Error('Vínculo disponível somente pela criação de tarefa.');
      res.end(JSON.stringify(req.url==='/operations-api/task'?await linkTask(input):await operations.command(input)));
    }catch(e){res.writeHead(422);res.end(JSON.stringify({error:e.message}));}return;
  }
  if(req.method!=='GET' && req.method!=='HEAD') {res.writeHead(405,{'Allow':'GET, HEAD'});res.end();return;}
  const path=new URL(req.url,'http://localhost').pathname;
  if(path.startsWith('/api/')) {
    res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');
    if(path!=='/api/office') {res.writeHead(404);res.end(JSON.stringify({error:'Rota não encontrada'}));return;}
    try {
      if(!cached || Date.now()-cached.time>10000) {
        inFlight ??= getSnapshot(read).then(data=>{cached={time:Date.now(),data};return data;}).finally(()=>{inFlight=null;});
        await inFlight;
      }
      res.end(JSON.stringify(cached.data));
    } catch {res.writeHead(502);res.end(JSON.stringify({error:'Não foi possível consultar o Paperclip em 127.0.0.1:3100. Verifique se a instância está disponível e se a autenticação está configurada no servidor.'}));}
    return;
  }
  if(vite) {vite.middlewares(req,res);return;}
  try {
    const dist=resolve(root,'dist');let file=resolve(dist,'.'+decodeURIComponent(path));
    if(file!==dist&&!file.startsWith(dist+'/')) throw new Error('Invalid path');
    try {if(!(await stat(file)).isFile()) file=resolve(dist,'index.html');}catch {file=resolve(dist,'index.html');}
    const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png'};
    res.setHeader('Content-Type',types[extname(file)]||'application/octet-stream');res.end(await readFile(file));
  }catch {res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Não encontrado');}
});
server.listen(Number(process.env.PORT)||4173,'127.0.0.1',()=>console.log('Escritório virtual: http://127.0.0.1:'+server.address().port));
for(const signal of ['SIGINT','SIGTERM']) process.on(signal,async()=>{await vite?.close();server.close();});
