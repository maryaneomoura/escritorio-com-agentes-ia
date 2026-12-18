import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {ExpandedEngine,pointSegment} from '../src/expanded/expanded-engine.mjs';
import {nodes,edges,solidRects,pathBetween,activities,openPlan,clearSegment,seatSockets,emptyStation} from '../src/expanded/expanded-layout.mjs';
const team=JSON.parse(readFileSync(new URL('../src/equipe.json',import.meta.url)));
const members=team.map(p=>({id:p.id,name:p.nome,home:p.posto,room:p.sala,imagem:p.imagem}));
const run=(engine,seconds)=>{for(let t=0;t<seconds*10;t++)engine.step(.1);};
test('expanded floor has 16 unique real identities and all homes reach every shared room',()=>{
 assert.equal(members.length,16);assert.equal(new Set(members.map(m=>m.id)).size,16);
 for(const member of members)for(const activity of Object.values(activities))for(const target of activity.targets){const path=pathBetween(member.home,target);assert.equal(path[0],member.home);assert.equal(path.at(-1),target);}
});
test('open-plan paths connect the areas while avoiding desk islands, low dividers and equipment',()=>{
 assert.equal(openPlan,true);
 const inside=(p,[x,y,w,h])=>p.x>x&&p.x<x+w&&p.y>y&&p.y<y+h;
 for(const [a,b] of edges){const A=nodes[a],B=nodes[b];assert.ok(clearSegment(A,B),`${a} -> ${b} crosses a divider`);for(let i=0;i<=20;i++){const t=i/20,p={x:A.x+(B.x-A.x)*t,y:A.y+(B.y-A.y)*t};assert.ok(!solidRects.some(r=>inside(p,r)),`${a} -> ${b} crosses furniture`);}}
});
test('every shared-room interaction gathers the participants, alternates bubbles and returns everyone home',()=>{
 for(const [type,activity] of Object.entries(activities)){
  const e=new ExpandedEngine(members,{automatic:false}),count=activity.targets.length===4?4:activity.targets.length,ids=[members[8].id,members[0].id,members[7].id,members[5].id].slice(0,count);
  assert.ok(e.request(type,ids).ok);const speakers=new Set();let gatheringSeen=false;
  for(let t=0;t<6000;t++){e.step(.1);const s=e.snapshot();s.bubbles.forEach(b=>{speakers.add(b.id);assert.ok(b.text.length>10);});if(s.events.some(v=>v.started!==null))gatheringSeen=true;}
  assert.ok(gatheringSeen,type);assert.equal(speakers.size,count,type);assert.ok(e.actors.every(a=>a.state==='working'&&a.node===a.home),type);
 }
});
test('automatic cross-department routine remains collision-free, fairly rotates all 16 and drains without deadlock',()=>{
 let seed=42;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};const e=new ExpandedEngine(members,{random});
 for(let t=0;t<25000;t++){e.step(.1);assert.ok(e.actors.filter(a=>a.state!=='working').length<=5);for(let i=0;i<e.actors.length;i++)for(let j=i+1;j<e.actors.length;j++)assert.ok(Math.hypot(e.actors[i].position.x-e.actors[j].position.x,e.actors[i].position.y-e.actors[j].position.y)>=16,'Character collision');}
 assert.ok(e.actors.every(a=>a.outings>0));e.automatic=false;run(e,600);assert.ok(e.actors.every(a=>a.state==='working'&&a.node===a.home));
});
test('invalid participants and busy actors do not start another event; snapshots cannot mutate engine state',()=>{
 const e=new ExpandedEngine(members,{automatic:false}),id=members[0].id;
 assert.equal(e.request('meeting',[id,id]).ok,false);assert.equal(e.request('meeting',['missing']).ok,false);
 assert.ok(e.request('coffee',[id,members[8].id]).ok);assert.equal(e.request('lounge',[id,members[9].id]).ok,false);
 const s=e.snapshot();s.actors[0].position.x=-999;s.events[0].ids.push('bad');assert.notEqual(e.actors[0].position.x,-999);assert.equal(e.snapshot().events[0].ids.length,2);
});
test('every person has a unique post, an image and five registered frames',()=>{
 const sprites=JSON.parse(readFileSync(new URL('../src/sprites.json',import.meta.url)));
 assert.equal(new Set(members.map(m=>m.home)).size,16);
 for(const m of members){
  assert.ok(nodes[m.home]&&seatSockets[m.home],m.home);
  const png=readFileSync(new URL(`../src/assets/personagens/${m.imagem}.png`,import.meta.url)),s=sprites[m.imagem];
  assert.equal(png.readUInt32BE(16),s.width,m.imagem);assert.equal(png.readUInt32BE(20),s.height,m.imagem);assert.equal(s.frames.length,5);
  for(const f of s.frames){assert.ok(f.width>10&&f.height>10);assert.ok(f.x>=0&&f.y>=0&&f.x+f.width<=s.width&&f.y+f.height<=s.height);}
 }
 assert.ok(!members.some(m=>nodes[m.home].x===emptyStation.x&&nodes[m.home].y===emptyStation.y));
});
