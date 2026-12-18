import {readFile,writeFile,mkdir,rename} from 'node:fs/promises';
import {dirname} from 'node:path';
import {randomUUID} from 'node:crypto';
import {readFileSync} from 'node:fs';
const team=JSON.parse(readFileSync(new URL('../src/equipe.json',import.meta.url),'utf8'));
const idOf=imagem=>{const p=team.find(p=>p.imagem===imagem);if(!p)throw new Error(`Falta a função ${imagem} no equipe.json.`);return p.id;};
export const STAGES=['Pesquisa','Qualificação','CRM','Prospecção','Proposta','Growth','Aprovação humana'];
export const OWNERS=['pesquisa-nacional','qualificacao','crm','prospeccao','propostas','crescimento','direcao'].map(idOf);
const clean=(v,max=4000)=>typeof v==='string'?v.trim().slice(0,max):'';
const siteKey=value=>{try{const url=new URL(/^https?:\/\//i.test(value)?value:'https://'+value);return url.hostname.replace(/^www\./,'').toLowerCase()+url.pathname.replace(/\/$/,'');}catch{return normalize(value);}};
const normalize=v=>clean(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
export function applyCommand(state,command){
 const next=structuredClone(state),now=new Date().toISOString();
 if(command.type==='create'){
  const p=command.company||{},name=clean(p.name,160),city=clean(p.city,100),cnpj=clean(p.cnpj,32).replace(/\D/g,''),site=clean(p.site,300);
  if(!name||!city)throw new Error('Nome e cidade são obrigatórios.');
  if(cnpj&&cnpj.length!==14)throw new Error('CNPJ deve ter 14 dígitos.');
  if(next.companies.some(c=>cnpj&&c.cnpj===cnpj||site&&siteKey(c.site)===siteKey(site)||normalize(c.name)===normalize(name)&&normalize(c.city)===normalize(city)))throw new Error('Empresa já cadastrada: confira CNPJ, site ou nome e cidade.');
  const local=(process.env.CIDADES_LOCAIS||'').split(',').map(normalize).filter(Boolean).includes(normalize(city));
  next.companies.push({id:randomUUID(),name,city,cnpj,site,testData:p.testData===true,stage:0,ownerId:local?idOf('pesquisa-local'):OWNERS[0],research:clean(p.research),qualification:'',notes:'',prospecting:'',proposal:'',growth:'',score:0,estimatedValue:0,revision:1,approval:null,taskIds:[],createdAt:now,updatedAt:now,history:[{at:now,event:'Empresa cadastrada',actor:'Humano'}]});
 }else{
  const c=next.companies.find(c=>c.id===command.id);if(!c)throw new Error('Empresa não encontrada.');
  if(command.revision!==c.revision)throw new Error('Registro atualizado em outra sessão. Recarregue antes de salvar.');
  if(command.type==='update'){
   const previous=Object.fromEntries(['research','qualification','notes','prospecting','proposal','growth','score','estimatedValue'].map(k=>[k,c[k]]));
   for(const key of ['research','qualification','notes','prospecting','proposal','growth'])if(key in (command.fields||{}))c[key]=clean(command.fields[key]);
   for(const key of ['score','estimatedValue'])if(key in (command.fields||{})){const value=Number(command.fields[key]);if(!Number.isFinite(value)||value<0||key==='score'&&value>100)throw new Error('Pontuação deve ser 0–100 e valor deve ser positivo.');c[key]=value;}
   c.approval=null;c.history.push({at:now,event:'Conteúdo atualizado; revisão humana pendente',actor:'Humano',changes:Object.keys(previous).filter(k=>previous[k]!==c[k]).map(k=>({field:k,before:previous[k],after:c[k]}))});
  }else if(command.type==='advance'){
   const required=['research','qualification','notes','prospecting','proposal','growth'][c.stage];
   if(c.stage>=6)throw new Error('A etapa final exige revisão humana.');
   if(!c[required])throw new Error(`Registre ${required} antes de avançar.`);
   c.stage++;c.ownerId=OWNERS[c.stage];c.approval=null;c.history.push({at:now,event:`Encaminhado para ${STAGES[c.stage]}`,actor:'Humano'});
  }else if(command.type==='review'){
   if(c.stage!==6||!c.proposal||!c.growth)throw new Error('Conclua a proposta e a análise antes da revisão.');
   if(!['approved','rejected'].includes(command.decision)||!clean(command.note,2000))throw new Error('Informe a decisão e a justificativa humana.');
   c.approval={decision:command.decision,note:clean(command.note,2000),at:now,revision:c.revision+1,reviewer:'Operador humano local'};
   c.history.push({at:now,event:`Revisão humana: ${command.decision}`,actor:'Humano'});
  }else if(command.type==='linkTask'){
   if(!/^[a-f0-9-]{36}$/.test(command.taskId))throw new Error('ID de tarefa inválido.');
   c.taskIds=[...new Set([...c.taskIds,command.taskId])];c.history.push({at:now,event:'Tarefa Paperclip vinculada',actor:'Humano'});
  }else throw new Error('Comando não permitido.');
  c.revision++;c.updatedAt=now;
 }
 next.version++;return next;
}
export function createStore(file){
 let queue=Promise.resolve();
 const read=async()=>{try{const value=JSON.parse(await readFile(file,'utf8'));if(value.schema!==1||!Array.isArray(value.companies))throw new Error('Base comercial inválida.');return value;}catch(e){if(e.code==='ENOENT')return {schema:1,version:0,companies:[]};throw e;}};
 const command=input=>{const operation=queue.then(async()=>{const state=applyCommand(await read(),input);await mkdir(dirname(file),{recursive:true});const temp=file+'.'+randomUUID()+'.tmp';await writeFile(temp,JSON.stringify(state,null,2)+'\n',{mode:0o600});await rename(temp,file);return state;});queue=operation.catch(()=>{});return operation;};
 return {read,command};
}
