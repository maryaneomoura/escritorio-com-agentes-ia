// Lista os agentes do seu Paperclip e confere quais já estão no src/equipe.json. Só leitura.
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
try{process.loadEnvFile(join(root,'.env'));}catch(e){if(e.code!=='ENOENT')throw e;}
const fail=message=>{console.error(message);process.exit(1);};
const company=process.env.PAPERCLIP_COMPANY_ID||'';
if(!/^[0-9a-f-]{36}$/i.test(company))fail('Preencha PAPERCLIP_COMPANY_ID no arquivo .env.');
const base=process.env.PAPERCLIP_URL||'http://127.0.0.1:3100',key=process.env.PAPERCLIP_API_KEY;
const res=await fetch(`${base}/api/companies/${company}/agents`,{headers:key?{Authorization:`Bearer ${key}`}:{},signal:AbortSignal.timeout(8000)}).catch(()=>fail(`Não consegui falar com o Paperclip em ${base}. Ele está aberto?`));
if(!res.ok)fail(`O Paperclip respondeu ${res.status}.`);
const data=await res.json(),agents=Array.isArray(data)?data:data.items;
const team=JSON.parse(await readFile(join(root,'src/equipe.json'),'utf8'));
console.log('Agentes no Paperclip:');
for(const a of agents)console.log(`  ${a.id}  ${a.name}${team.some(p=>p.id===a.id)?'  ✓ ligado':''}`);
console.log('\nPersonagens em src/equipe.json:');
for(const p of team)console.log(`  ${agents.some(a=>a.id===p.id)?'✓':'·'} ${p.nome.padEnd(9)} ${p.funcao}`);
console.log('\nPara ligar, copie o ID do agente para o campo "id" do personagem em src/equipe.json.');
