import {nodes,pathBetween,activities} from './expanded-layout.mjs';
export const labels={working:'No posto',queued:'Aguardando passagem',walking:'Caminhando',returning:'Voltando ao posto',gathering:'Aguardando colegas',talking:'Conversando',meeting:'Em reunião',coffee:'Tomando café',lounge:'Na convivência',photography:'Visitando o estúdio'};
export function pointSegment(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);}
function orient(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);}
export function segmentDistance(a,b,c,d){
 if(Math.max(Math.min(a.x,b.x),Math.min(c.x,d.x))<=Math.min(Math.max(a.x,b.x),Math.max(c.x,d.x))&&Math.max(Math.min(a.y,b.y),Math.min(c.y,d.y))<=Math.min(Math.max(a.y,b.y),Math.max(c.y,d.y))&&orient(a,b,c)*orient(a,b,d)<=0&&orient(c,d,a)*orient(c,d,b)<=0)return 0;
 return Math.min(pointSegment(a,c,d),pointSegment(b,c,d),pointSegment(c,a,b),pointSegment(d,a,b));
}
const utterances={
 meeting:['Vamos alinhar o objetivo antes de dividir as entregas?','Eu organizo as prioridades e registro as próximas etapas.','Podemos revisar os rascunhos juntos antes de apresentar à direção.','Combinado. Cada pessoa volta ao posto com uma etapa clara.'],
 coffee:['Uma pausa para o café e já volto com novas ideias.','Podemos conversar sobre aquela ideia de conteúdo?','Boa! Depois da pausa eu preparo um rascunho.','Fechado. Vamos levar isso para a próxima reunião.'],
 lounge:['Às vezes a melhor ideia aparece fora da mesa.','Que tal contar a história por trás do trabalho do Studio?','Gosto dessa ideia. Vou anotar para a equipe.','Depois podemos comparar dois caminhos criativos.'],
 commercial:['O que as pessoas mais perguntam antes de contratar?','Essa pergunta pode virar um conteúdo bem útil.','Vamos juntar as dúvidas com exemplos do nosso trabalho.','Eu organizo o resumo para revisarmos.'],
 marketing:['Qual problema esse conteúdo ajuda a resolver?','Podemos começar pela dúvida mais comum do público.','Eu preparo uma primeira versão e você dá uma olhada.','Vamos apresentar as opções para a direção.'],
 photography:['Vou conferir o espaço para a próxima produção.','O briefing ajuda a escolher as cenas e a iluminação.'],
};
export class ExpandedEngine{
 constructor(members,{random=Math.random,automatic=true}={}){
  this.random=random;this.automatic=automatic;this.time=0;this.nextAuto=10;this.serial=0;this.events=[];this.log=[];
  this.actors=members.map((m,i)=>({...m,node:m.home,position:{...nodes[m.home]},state:'working',stateTime:i*.2,seated:true,flip:false,route:null,routeIndex:0,target:null,returning:false,eventId:null,outings:0,retryAt:0}));
 }
 request(type,ids){
  const activity=activities[type];if(!activity)return {ok:false,message:'Escolha um ambiente válido.'};
  const unique=[...new Set(ids)],actors=unique.map(id=>this.actors.find(a=>a.id===id));
  if(unique.length!==ids.length||!actors.length||actors.length>activity.targets.length||actors.some(a=>!a))return {ok:false,message:'Escolha participantes diferentes e disponíveis.'};
  if(actors.some(a=>a.state!=='working'))return {ok:false,message:'Um dos participantes está em outra interação. Aguarde o retorno ao posto.'};
  if(this.actors.filter(a=>a.state!=='working').length+actors.length>5)return {ok:false,message:'Aguarde uma interação terminar para liberar os corredores.'};
  if(this.events.some(e=>e.type===type))return {ok:false,message:'Esse ambiente está reservado para outra interação.'};
  const event={id:++this.serial,type,ids:unique,started:null};this.events.push(event);
  actors.forEach((a,i)=>{a.target=activity.targets[i];a.state='queued';a.stateTime=0;a.eventId=event.id;a.returning=false;a.retryAt=0;a.outings++;});
  this.log.unshift({at:this.time,text:`${actors.map(a=>a.name).join(' e ')} · ${activity.label}`});this.log=this.log.slice(0,12);
  return {ok:true,message:`${activity.label} solicitada. A equipe seguirá pelos corredores entre as ilhas.`};
 }
 canReserve(actor,path){
  const points=path.map(id=>nodes[id]);
  for(const other of this.actors){
   if(other===actor)continue;
   for(let i=1;i<points.length;i++){
    if(pointSegment(other.position,points[i-1],points[i])<17)return false;
    if(other.route){const p=other.route.map(id=>nodes[id]);for(let j=1;j<p.length;j++)if(segmentDistance(points[i-1],points[i],p[j-1],p[j])<20)return false;}
   }
  }
  return true;
 }
 startRoute(a){let path;try{path=pathBetween(a.node,a.target,this.actors.filter(other=>other!==a&&!other.route).map(other=>other.position));}catch{return false;}if(!this.canReserve(a,path))return false;a.route=path;a.routeIndex=1;a.state=a.returning?'returning':'walking';a.stateTime=0;a.seated=false;return true;}
 step(dt){
  dt=Math.min(.1,Math.max(0,dt));this.time+=dt;
  for(const a of this.actors){
   a.stateTime+=dt;
   if(a.state==='queued'&&this.time>=a.retryAt){a.retryAt=this.time+.35;this.startRoute(a);}
   if(a.route){
    let budget=dt*65;
    while(budget>0&&a.route){const target=nodes[a.route[a.routeIndex]],dx=target.x-a.position.x,dy=target.y-a.position.y,d=Math.hypot(dx,dy);if(Math.abs(dx)>1)a.flip=dx<0;
     if(d<=budget){a.position={...target};a.node=a.route[a.routeIndex];a.routeIndex++;budget-=d;if(a.routeIndex>=a.route.length){a.route=null;a.stateTime=0;if(a.returning){a.state='working';a.seated=true;a.flip=false;a.target=null;a.eventId=null;a.returning=false;}else{a.state='gathering';a.seated=activities[this.events.find(e=>e.id===a.eventId)?.type]?.seated||false;}}}
     else{a.position.x+=dx/d*budget;a.position.y+=dy/d*budget;budget=0;}
    }
   }
  }
  for(const e of [...this.events]){
   const participants=e.ids.map(id=>this.actors.find(a=>a.id===id));
   if(e.started===null&&participants.every(a=>a.state==='gathering')){e.started=this.time;const center=participants.reduce((sum,a)=>sum+a.position.x,0)/participants.length;participants.forEach(a=>{a.state=e.type==='meeting'?'meeting':e.type==='photography'?'photography':e.type==='coffee'?'coffee':'talking';a.flip=a.position.x>center;a.stateTime=0;});}
   if(e.started!==null&&this.time-e.started>=activities[e.type].duration){participants.forEach(a=>{a.target=a.home;a.returning=true;a.state='queued';a.stateTime=0;a.retryAt=0;});this.events=this.events.filter(other=>other!==e);}
  }
  if(this.automatic&&this.time>=this.nextAuto){
   this.nextAuto=this.time+12+this.random()*8;
   const free=this.actors.filter(a=>a.state==='working').sort((a,b)=>a.outings-b.outings||a.id.localeCompare(b.id));
   if(free.length>=2){const first=free[Math.floor(this.random()*Math.min(4,free.length))],others=free.filter(a=>a.id!==first.id&&a.room!==first.room),second=others[Math.floor(this.random()*others.length)];if(second){const types=['coffee','meeting','lounge','commercial','marketing'];this.request(types[Math.floor(this.random()*types.length)],[first.id,second.id]);}}
  }
 }
 snapshot(){
  const bubbles=[];
  for(const e of this.events){if(e.started===null)continue;const turn=Math.floor((this.time-e.started)/4.5),id=e.ids[turn%e.ids.length],lines=utterances[e.type];bubbles.push({id,text:lines[turn%lines.length]});}
  return {time:this.time,actors:this.actors.map(a=>({...a,position:{...a.position},route:a.route?[...a.route]:null})),bubbles,events:this.events.map(e=>({...e,ids:[...e.ids]})),log:this.log.map(e=>({...e}))};
 }
}
