export const COMPANY_ID = process.env.PAPERCLIP_COMPANY_ID || '00000000-0000-4000-8000-000000000000';
export function sanitizeAgent(a) {
  if (!a || typeof a.id !== 'string' || typeof a.name !== 'string' || typeof a.status !== 'string') throw new Error('Resposta de agentes inválida');
  return {id:a.id, name:a.name, role:a.role, title:a.title, status:a.status, capabilities:a.capabilities, pauseReason:a.pauseReason, errorReason:a.errorReason, reportsTo:a.reportsTo};
}
export function list(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  throw new Error('Formato inesperado na API do Paperclip');
}
export function sanitizeActivity(a) {return {id:a.id, action:a.action, actorType:a.actorType, actorId:a.actorId, agentId:a.agentId, entityType:a.entityType, entityId:a.entityId, createdAt:a.createdAt};}
export function createReader({base=process.env.PAPERCLIP_URL || 'http://127.0.0.1:3100', key=process.env.PAPERCLIP_API_KEY, fetchImpl=fetch}={}) {
  const url = new URL(base);
  if (!['127.0.0.1','localhost','[::1]'].includes(url.hostname) || url.protocol !== 'http:') throw new Error('PAPERCLIP_URL deve usar HTTP em loopback');
  return async function read(path) {
    // Fixed company-scoped allowlist. No generic proxy and no write methods.
    if (![ `/api/companies/${COMPANY_ID}/agents`, `/api/companies/${COMPANY_ID}/issues`, `/api/companies/${COMPANY_ID}/activity?limit=100`, `/api/companies/${COMPANY_ID}/heartbeat-runs?limit=50`, `/api/companies/${COMPANY_ID}/approvals` ].includes(path)) throw new Error('Rota não permitida');
    const res = await fetchImpl(new URL(path, url), {method:'GET', headers:{Accept:'application/json', ...(key ? {Authorization:`Bearer ${key}`} : {})}, signal:AbortSignal.timeout(8000), redirect:'error'});
    if (!res.ok) throw new Error(`Paperclip respondeu HTTP ${res.status}`);
    return list(await res.json());
  };
}
export function safeText(value,max=4000){
 if(typeof value!=='string')return null;
 let text=value.slice(0,max);
 for(const secret of [process.env.PAPERCLIP_API_KEY,process.env.OPENAI_API_KEY].filter(Boolean))text=text.split(secret).join('[oculto]');
 return text.replace(/(?:Bearer\s+|sk-[a-zA-Z0-9_-]{8,}|pcp_[a-zA-Z0-9_-]{8,})[a-zA-Z0-9._-]*/gi,'[credencial oculta]');
}
export function sanitizeRun(r){return {id:r.id,agentId:r.agentId,issueId:r.issueId??null,status:r.status,startedAt:r.startedAt,finishedAt:r.finishedAt,createdAt:r.createdAt,summary:safeText(r.resultJson?.summary),error:safeText(r.error,2000),errorCode:safeText(r.errorCode,200),exitCode:Number.isInteger(r.exitCode)?r.exitCode:null};}
export async function getSnapshot(read) {
  const agents = (await read(`/api/companies/${COMPANY_ID}/agents`)).map(sanitizeAgent);
  const results = await Promise.allSettled([read(`/api/companies/${COMPANY_ID}/issues`),read(`/api/companies/${COMPANY_ID}/activity?limit=100`),read(`/api/companies/${COMPANY_ID}/heartbeat-runs?limit=50`),read(`/api/companies/${COMPANY_ID}/approvals`)]);
  return {companyId:COMPANY_ID, agents, issues:results[0].status==='fulfilled' ? results[0].value.map(i=>({id:i.id, identifier:i.identifier, title:i.title, status:i.status, assigneeAgentId:i.assigneeAgentId, updatedAt:i.updatedAt})) : null,
    activities:results[1].status==='fulfilled' ? results[1].value.map(sanitizeActivity) : null,
    runs:results[2].status==='fulfilled' ? results[2].value.map(sanitizeRun) : null,
    approvals:results[3].status==='fulfilled'?results[3].value.map(a=>({id:a.id,type:a.type,status:a.status,requestedByAgentId:a.requestedByAgentId,createdAt:a.createdAt,decisionNote:safeText(a.decisionNote,2000)})):null,
    warnings:results.flatMap((r,i)=>r.status==='rejected' ? [['Tarefas indisponíveis na API.','Atividades indisponíveis na API.','Histórico de execuções indisponível na API.','Aprovações indisponíveis na API.'][i]] : []), updatedAt:new Date().toISOString()};
}
