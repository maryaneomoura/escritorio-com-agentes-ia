import {test} from 'node:test';
import assert from 'node:assert/strict';
import {COMPANY_ID,createReader,getSnapshot,sanitizeAgent} from './paperclip.mjs';
test('credentials and adapter configuration never cross into the UI',()=>{
 const agent=sanitizeAgent({id:'real-id',name:'Agent',status:'paused',adapterConfig:{env:{SECRET:'secret'}},runtimeConfig:{heartbeat:{enabled:true}}});
 assert.equal(agent.status,'paused');assert.equal(agent.id,'real-id');assert.ok(!('adapterConfig' in agent));assert.ok(!('runtimeConfig' in agent));
});
test('reader allows only fixed GET routes and keeps token server-side',async()=>{
 let calls=0;
 const read=createReader({key:'test-key',fetchImpl:async(url,opts)=>{calls++;assert.equal(opts.method,'GET');assert.equal(opts.headers.Authorization,'Bearer test-key');assert.equal(url.hostname,'127.0.0.1');return {ok:true,json:async()=>[]};}});
 await read(`/api/companies/${COMPANY_ID}/agents`);
 await assert.rejects(read('/api/agents/real-id/heartbeat/invoke'),/não permitida/);
 await assert.rejects(read('https://other.test'),/não permitida/);assert.equal(calls,1);
 assert.throws(()=>createReader({base:'https://other.test'}));
});
test('missing tasks remain unavailable rather than fabricated empty results',async()=>{
 const read=async(path)=>{if(path.endsWith('/agents'))return [{id:'real-id',name:'A',status:'paused'}];throw new Error('unavailable');};
 const result=await getSnapshot(read);assert.equal(result.agents[0].status,'paused');assert.equal(result.issues,null);assert.equal(result.activities,null);assert.equal(result.warnings.length,4);
});
test('agent failure propagates instead of inventing a healthy snapshot',async()=>{
 await assert.rejects(getSnapshot(async()=>{throw new Error('offline');}),/offline/);
});

test('run history strips logs, diagnostics, context and configuration from browser responses',async()=>{
 const read=async path=>path.endsWith('/agents')?[{id:'a',name:'A',status:'paused'}]:path.includes('heartbeat-runs')?[{id:'r',agentId:'a',status:'succeeded',startedAt:'2026-11-10T00:00:00Z',finishedAt:null,createdAt:'2026-11-10T00:00:00Z',stdoutExcerpt:'secret',contextSnapshot:{env:'secret'},resultJson:{secret:true}}]:[];
 const result=await getSnapshot(read);assert.equal(result.runs[0].status,'succeeded');assert.ok(!JSON.stringify(result.runs).includes('secret'));assert.deepEqual(Object.keys(result.runs[0]).sort(),['id','agentId','issueId','status','startedAt','finishedAt','createdAt','summary','error','errorCode','exitCode'].sort());
});

 test('real summaries, failure reasons and approvals survive while credentials are redacted',async()=>{
 const read=async path=>path.endsWith('/agents')?[{id:'a',name:'A',status:'idle'}]:path.includes('heartbeat-runs')?[{id:'r',agentId:'a',status:'failed',error:'Bearer secret-token',errorCode:'runtime_error',exitCode:1,resultJson:{summary:'6 * 7 = 42',private:'secret'}}]:path.endsWith('/approvals')?[{id:'approval',type:'budget',status:'pending',payload:{token:'secret'}}]:[];
 const s=await getSnapshot(read);assert.equal(s.runs[0].summary,'6 * 7 = 42');assert.equal(s.runs[0].errorCode,'runtime_error');assert.equal(s.approvals[0].status,'pending');assert.ok(!JSON.stringify(s).includes('secret'));
 });
