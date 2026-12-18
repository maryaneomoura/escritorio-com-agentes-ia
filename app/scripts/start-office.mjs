import {spawn} from 'node:child_process';
import {open,mkdir,access,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const root=fileURLToPath(new URL('../',import.meta.url));
try{process.loadEnvFile(join(root,'.env'));}catch(error){if(error.code!=='ENOENT')throw error;}
const port=Number(process.env.PORT)||4173;
const url=`http://127.0.0.1:${port}`;
async function status(){
  try{
    const response=await fetch(url,{signal:AbortSignal.timeout(1000)});
    return response.ok&&(await response.text()).includes('Escritório Virtual')?'office':'occupied';
  }catch(error){if(error.cause?.code==='ECONNREFUSED')return 'stopped';throw error;}
}
const current=await status();
if(current==='office'){
  console.log(`Escritório já está disponível: ${url}`);
}else{
  if(current==='occupied')throw new Error(`A porta ${port} está ocupada por outro serviço.`);
  await access(join(root,'dist/index.html')).catch(()=>{throw new Error('Compile primeiro: npm run build');});
  const runtime=join(root,'data');await mkdir(runtime,{recursive:true});
  const log=await open(join(runtime,'server.log'),'a',0o600);
  const child=spawn(process.execPath,['server/index.mjs'],{cwd:root,detached:true,stdio:['ignore',log.fd,log.fd],env:process.env});
  const started=new Promise((resolve,reject)=>{child.once('spawn',resolve);child.once('error',reject);});
  try{await started;}finally{await log.close();}
  await writeFile(join(runtime,'server.pid'),String(child.pid)+'\n',{mode:0o600});
  child.unref();
  let ready=false;
  for(let attempt=0;attempt<30;attempt++){
    if(await status()==='office'){ready=true;break;}
    await new Promise(resolve=>setTimeout(resolve,200));
  }
  if(!ready)throw new Error('O servidor não iniciou. Consulte data/server.log.');
  console.log(`Escritório iniciado em segundo plano: ${url}`);
  console.log('Registro do servidor: data/server.log');
}
