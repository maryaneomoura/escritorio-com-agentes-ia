import {createHash} from 'node:crypto';
import {COMPANY_ID} from './paperclip.mjs';
import {STAGES} from './operations.mjs';
// An explicit operator click creates a backlog task. Backlog never wakes an agent.
export function createTaskLinker({store,fetchImpl=fetch,base=process.env.PAPERCLIP_URL||'http://127.0.0.1:3100',key=process.env.PAPERCLIP_API_KEY}){
 const url=new URL(base);if(url.protocol!=='http:'||!['127.0.0.1','localhost','[::1]'].includes(url.hostname))throw new Error('Paperclip deve usar loopback.');
 const locks=new Map();
 const request=async(path,body)=>{const r=await fetchImpl(new URL(path,url),{method:body?'POST':'GET',headers:{Accept:'application/json','Content-Type':'application/json',...(key?{Authorization:`Bearer ${key}`}:{})},...(body?{body:JSON.stringify(body)}:{}),redirect:'error',signal:AbortSignal.timeout(8000)});if(!r.ok)throw new Error(`Paperclip respondeu HTTP ${r.status}; confira o serviço antes de tentar novamente.`);return r.json();};
 return async({id,revision})=>{
  if(locks.has(id))return locks.get(id);
  const operation=(async()=>{
   const c=(await store.read()).companies.find(c=>c.id===id);if(!c||c.revision!==revision)throw new Error('Recarregue o cadastro antes de criar a tarefa.');
   const fingerprint=createHash('sha256').update(JSON.stringify([c.name,c.city,c.site,c.stage,c.research,c.qualification,c.notes,c.prospecting,c.proposal,c.growth])).digest('hex').slice(0,10);
   const title=`[Escritório ${c.id}/${fingerprint}] ${STAGES[c.stage]} · ${c.name}`;
   const raw=await request(`/api/companies/${COMPANY_ID}/issues`);const issues=Array.isArray(raw)?raw:raw.items;
   if(!Array.isArray(issues))throw new Error('Consulta de tarefas inválida.');
   const issue=issues.find(i=>i.title===title)||await request(`/api/companies/${COMPANY_ID}/issues`,{title,status:'backlog',priority:'medium',assigneeAgentId:c.ownerId,description:`Etapa ${STAGES[c.stage]}. Cadastro local ${c.id}, revisão ${c.revision}. ${c.testData?'DADOS FICTÍCIOS DE TESTE. ':''}Execução somente após ação humana separada no Paperclip. Produza apenas pesquisa/análise/rascunho; não envie mensagens ou emails, não publique anúncios, não contrate serviços, não faça compras ou despesas, não crie rotinas nem delegue automaticamente.\nEmpresa: ${c.name}\nCidade: ${c.city}\nSite informado pelo humano: ${c.site}\nPesquisa: ${c.research}\nQualificação: ${c.qualification}\nObservações: ${c.notes}\nPlano: ${c.prospecting}\nProposta: ${c.proposal}\nGrowth: ${c.growth}`});
   const latest=(await store.read()).companies.find(x=>x.id===id);
   return store.command({type:'linkTask',id,revision:latest.revision,taskId:issue.id});
  })();locks.set(id,operation);try{return await operation;}finally{locks.delete(id);}
 };
}
