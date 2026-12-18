import {test} from 'node:test';import assert from 'node:assert/strict';import {mkdtemp,rm} from 'node:fs/promises';import {tmpdir} from 'node:os';import {join} from 'node:path';import {applyCommand,createStore} from './operations.mjs';
const empty=()=>({schema:1,version:0,companies:[]});
test('commercial flow persists, blocks duplicates and requires complete human review; edits revoke approval',async()=>{
 const folder=await mkdtemp(join(tmpdir(),'escritorio-crm-'));try{
 const file=join(folder,'state.json'),s=createStore(file);let state=await s.command({type:'create',company:{name:'Restaurante Fictício',city:'Cidade Exemplo',testData:true}});let c=state.companies[0];
 await assert.rejects(s.command({type:'create',company:{name:'Restaurante Ficticio',city:'Cidade Exemplo'}}),/já cadastrada/);
 assert.throws(()=>applyCommand(state,{type:'advance',id:c.id,revision:c.revision}),/Registre/);
 for(const field of ['research','qualification','notes','prospecting','proposal','growth']){state=await s.command({type:'update',id:c.id,revision:c.revision,fields:{[field]:'Dados fictícios aprováveis'}});c=state.companies[0];state=await s.command({type:'advance',id:c.id,revision:c.revision});c=state.companies[0];}
 state=await s.command({type:'review',id:c.id,revision:c.revision,decision:'approved',note:'Revisão de teste pelo humano'});c=state.companies[0];assert.equal(c.approval.decision,'approved');
 assert.deepEqual(await createStore(file).read(),state);
 assert.throws(()=>applyCommand(state,{type:'send',id:c.id,revision:c.revision}),/não permitido/);
 await assert.rejects(s.command({type:'update',id:c.id,revision:1,fields:{notes:'antigo'}}),/outra sessão/);
 state=await s.command({type:'update',id:c.id,revision:c.revision,fields:{proposal:'Proposta alterada'}});assert.equal(state.companies[0].approval,null);
 }finally{await rm(folder,{recursive:true,force:true});}
});
test('serialized storage retains concurrent registrations',async()=>{const folder=await mkdtemp(join(tmpdir(),'escritorio-crm-'));try{const s=createStore(join(folder,'db.json'));await Promise.all(['A','B'].map(name=>s.command({type:'create',company:{name,city:'Outra Cidade'}})));assert.equal((await s.read()).companies.length,2);}finally{await rm(folder,{recursive:true,force:true});}});

test('explicit task creation uses backlog, deduplicates and never invokes an agent',async()=>{
 const {createTaskLinker}=await import('./commercial-tasks.mjs');const folder=await mkdtemp(join(tmpdir(),'escritorio-task-'));try{
 const store=createStore(join(folder,'state.json'));const state=await store.command({type:'create',company:{name:'Teste local',city:'Outra Cidade'}});const c=state.companies[0];let posts=0;const issues=[];
 const link=createTaskLinker({store,fetchImpl:async(url,opts)=>{assert.ok(url.pathname.endsWith('/issues'));if(opts.method==='POST'){posts++;const body=JSON.parse(opts.body);assert.equal(body.status,'backlog');assert.equal(body.assigneeAgentId,c.ownerId);issues.push({id:'00000000-0000-4000-8000-000000000001',title:body.title});return {ok:true,json:async()=>issues[0]};}return {ok:true,json:async()=>issues};}});
 let result=await link({id:c.id,revision:1});assert.equal(result.companies[0].taskIds.length,1);result=await link({id:c.id,revision:result.companies[0].revision});assert.equal(posts,1);assert.equal(result.companies[0].taskIds.length,1);
 }finally{await rm(folder,{recursive:true,force:true});}
});
