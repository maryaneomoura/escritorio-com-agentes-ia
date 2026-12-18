export const WIDTH=1461,HEIGHT=1076,openPlan=true;
export const rooms=[
 {id:'all',name:'Visão geral',x:730.5,y:538,zoom:1},
 {id:'commercial',name:'Ilha esquerda',x:385,y:505,zoom:2.35},
 {id:'marketing',name:'Ilha direita',x:1065,y:505,zoom:2.25},
 {id:'ceo',name:'Sala da direção',x:850,y:865,zoom:2.85},
 {id:'campaigns',name:'Sala de campanhas',x:1160,y:865,zoom:2.85},
 {id:'meeting',name:'Reunião',x:285,y:875,zoom:2.7},
 {id:'production',name:'Estúdio e edição',x:680,y:235,zoom:2.1},
 {id:'lounge',name:'Café e convivência',x:1220,y:260,zoom:2.8},
];
// The front-left station of the left island intentionally has no occupant.
export const emptyStation={x:260,y:575};
export const nodes={
 'desk-local':{x:260,y:395},'desk-qualification':{x:480,y:395},'desk-crm':{x:260,y:485},'desk-national':{x:480,y:485},'desk-metricas':{x:480,y:575},
 'desk-estrategia':{x:930,y:395},'desk-textos':{x:1130,y:395},'desk-video':{x:930,y:485},'desk-conteudo':{x:1130,y:485},'desk-publico':{x:930,y:575},'desk-design':{x:1130,y:575},
 'desk-creative':{x:715,y:335},'desk-growth':{x:905,y:335},'desk-prospect':{x:375,y:810},'desk-ceo':{x:850,y:830},'desk-campanhas':{x:1165,y:830},
 'meeting-seat-left1':{x:150,y:870},'meeting-seat-right1':{x:420,y:870},'meeting-seat-left2':{x:220,y:955},'meeting-seat-right2':{x:320,y:955},
 'coffee-one':{x:1100,y:300},'coffee-two':{x:1140,y:300},'sofa-one':{x:160,y:340},'sofa-two':{x:220,y:340},
 'commercial-chat1':{x:625,y:415},'commercial-chat2':{x:625,y:485},'marketing-chat1':{x:1310,y:590},'marketing-chat2':{x:1360,y:590},'photo-visit':{x:650,y:340},
};
export const seatSockets={
 'desk-local':{x:260,y:412,depth:440},'desk-qualification':{x:480,y:412,depth:440},'desk-crm':{x:260,y:502,depth:530},'desk-national':{x:480,y:502,depth:530},'desk-metricas':{x:480,y:592,depth:625},
 'desk-estrategia':{x:930,y:412,depth:440},'desk-textos':{x:1130,y:412,depth:440},'desk-video':{x:930,y:502,depth:530},'desk-conteudo':{x:1130,y:502,depth:530},'desk-publico':{x:930,y:592,depth:625},'desk-design':{x:1130,y:592,depth:625},
 'desk-creative':{x:715,y:274,depth:316},'desk-growth':{x:905,y:274,depth:316},'desk-prospect':{x:365,y:847,depth:837},'desk-ceo':{x:850,y:847,depth:856},'desk-campanhas':{x:1155,y:853,depth:856},
};
export const activities={
 meeting:{label:'Reunião de equipe',targets:['meeting-seat-left1','meeting-seat-right1','meeting-seat-left2','meeting-seat-right2'],duration:26,seated:true},
 coffee:{label:'Pausa para café',targets:['coffee-one','coffee-two'],duration:14,seated:false},
 lounge:{label:'Conversa na convivência',targets:['sofa-one','sofa-two'],duration:22,seated:false},
 commercial:{label:'Visita à ilha esquerda',targets:['commercial-chat1','commercial-chat2'],duration:20,seated:false},
 marketing:{label:'Conversa na ilha direita',targets:['marketing-chat1','marketing-chat2'],duration:20,seated:false},
 photography:{label:'Visita ao estúdio',targets:['photo-visit'],duration:16,seated:false},
};
export const solidRects=[
 [195,437,181,35],[411,437,179,35],[202,527,175,33],[411,527,179,33],[207,627,170,39],[411,627,179,39],
 [864,437,164,35],[1064,437,170,35],[865,527,168,33],[1065,527,186,33],[877,627,159,39],[1066,627,199,39],
 [902,657,344,35],[818,635,29,32],[1313,507,82,55],
 [679,282,158,30],[850,282,153,30],
 [91,280,130,30],[208,291,52,22],[1175,316,133,28],
 [1084,235,195,33],[620,280,30,30],[402,271,104,30],[345,293,49,23],[572,297,49,23],[511,293,47,22],
 [175,857,210,65],[719,750,302,28],[1030,750,247,28],[753,888,215,32],[1060,888,203,32],
 [729,960,62,36],[915,960,62,36],[825,960,62,25],[1049,960,65,36],[1217,960,61,36],[1141,960,61,25],
 [1366,978,30,30],[64,968,31,38],
];
// Only the floor-contact part of each low partition blocks foot navigation.
export const partitionPolygons=[];
const visuals=[];
for(const [x,top,bottom] of [[175,358,475],[184,447,562],[190,538,674],[379,358,475],[386,447,562],[390,538,674],[844,358,475],[846,447,562],[851,538,674],[1030,358,475],[1031,447,562],[1040,538,674],[1248,487,674]]){
 visuals.push([[x,top+20],[x+24,top],[x+24,bottom-5],[x,bottom]]);
 partitionPolygons.push([[x,bottom-35],[x+9,bottom-39],[x+26,bottom-5],[x+18,bottom]]);
}
const surface=(x,y,w,end)=>[[x,y],[x+w,y],[x+w,end],[x,end]];
export const deskMasks=[
 surface(195,411,181,475),surface(411,411,179,475),surface(202,501,175,563),surface(411,501,179,563),surface(207,598,170,672),surface(411,598,179,672),
 surface(864,411,164,475),surface(1064,411,170,475),surface(865,501,168,563),surface(1065,501,186,563),surface(877,598,159,672),surface(1066,598,199,672),
 ...visuals,surface(679,253,158,314),surface(850,253,153,314),surface(175,839,210,923),surface(753,853,215,923),surface(1060,853,203,923),
 [[719,711],[1021,711],[1021,852],[719,852]],[[1030,711],[1277,711],[1277,852],[1030,852]],
 [[697,269],[739,269],[748,330],[697,330]],[[884,269],[925,269],[937,330],[884,330]],
];

const distanceToSegment=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p.x-a[0]-t*dx,p.y-a[1]-t*dy);};
function inPolygon(p,poly){let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>p.y)!==(b[1]>p.y)&&p.x<(b[0]-a[0])*(p.y-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;}
export function walkable(p,margin=6){
 if(p.y<270||p.y>1015||p.x<Math.max(55,155-.10*p.y)||p.x>Math.min(WIDTH-55,WIDTH-155+.10*p.y))return false;
 if(solidRects.some(([x,y,w,h])=>p.x>=x-margin&&p.x<=x+w+margin&&p.y>=y-margin&&p.y<=y+h+margin))return false;
 for(const poly of partitionPolygons){if(inPolygon(p,poly))return false;for(let i=0;i<poly.length;i++)if(distanceToSegment(p,poly[i],poly[(i+1)%poly.length])<margin)return false;}
 return true;
}
export function clearSegment(a,b,margin=6){const count=Math.max(1,Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/4));for(let i=0;i<=count;i++){const t=i/count;if(!walkable({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t},margin))return false;}return true;}
const STEP=10,grid=new Map();
for(let y=270;y<=1010;y+=STEP)for(let x=30;x<=WIDTH-30;x+=STEP){const p={x,y};if(walkable(p))grid.set(`${x},${y}`,p);}
const adjacent=new Map();
for(const [key,p] of grid){const list=[];for(const [dx,dy] of [[STEP,0],[-STEP,0],[0,STEP],[0,-STEP]]){const id=`${p.x+dx},${p.y+dy}`,next=grid.get(id);if(next&&clearSegment(p,next))list.push(id);}adjacent.set(key,list);}
class Heap{constructor(){this.items=[];}push(v){let i=this.items.length;this.items.push(v);while(i>0){const parent=(i-1)>>1;if(this.items[parent].score<=v.score)break;this.items[i]=this.items[parent];i=parent;}this.items[i]=v;}pop(){const top=this.items[0],last=this.items.pop();if(this.items.length){let i=0;while(true){let child=i*2+1;if(child>=this.items.length)break;if(child+1<this.items.length&&this.items[child+1].score<this.items[child].score)child++;if(this.items[child].score>=last.score)break;this.items[i]=this.items[child];i=child;}this.items[i]=last;}return top;}get length(){return this.items.length;}}
function connection(name){const p=nodes[name];if(!p)throw Error('Destino inválido.');const candidates=[];for(let dy=-30;dy<=30;dy+=10)for(let dx=-30;dx<=30;dx+=10){const x=Math.round(p.x/10)*10+dx,y=Math.round(p.y/10)*10+dy,key=`${x},${y}`,g=grid.get(key);if(g&&clearSegment(p,g))candidates.push({key,distance:Math.hypot(g.x-p.x,g.y-p.y)});}candidates.sort((a,b)=>a.distance-b.distance);if(!candidates.length)throw Error(`Posto sem passagem: ${name} (${p.x},${p.y})`);return candidates[0].key;}
const roots=new Map(Object.keys(nodes).map(id=>[id,connection(id)])),cache=new Map();
export const edges=[];
export function pathBetween(start,end,blockers=[]){
 if(!roots.has(start)||!roots.has(end))throw Error('Destino inválido.');
 const key=start+'>'+end+'|'+blockers.map(p=>`${Math.round(p.x)},${Math.round(p.y)}`).join(';');if(cache.has(key))return [...cache.get(key)];
 const from=roots.get(start),to=roots.get(end),goal=grid.get(to),heap=new Heap(),cost=new Map([[from,0]]),prev=new Map([[from,null]]),closed=new Set();heap.push({key:from,score:0});
 const blocked=p=>blockers.some(b=>Math.hypot(p.x-b.x,p.y-b.y)<19);
 while(heap.length){const current=heap.pop().key;if(closed.has(current))continue;if(current===to)break;closed.add(current);for(const next of adjacent.get(current)){if(closed.has(next))continue;const p=grid.get(next);if(next!==to&&next!==from&&blocked(p))continue;const g=cost.get(current)+STEP;if(g<(cost.get(next)??Infinity)){cost.set(next,g);prev.set(next,current);heap.push({key:next,score:g+Math.abs(p.x-goal.x)+Math.abs(p.y-goal.y)});}}}
 if(!prev.has(to))throw Error('A passagem está ocupada.');
 const path=[];for(let at=to;at;at=prev.get(at))path.push(grid.get(at));path.reverse();
 const compact=[];for(let i=0;i<path.length;i++){const a=path[i-1],b=path[i],c=path[i+1];if(a&&c&&(b.x-a.x)*(c.y-b.y)===(b.y-a.y)*(c.x-b.x))continue;compact.push(b);}
 const result=[start];for(const p of compact){const id=`grid:${p.x},${p.y}`;nodes[id]=p;if(p.x!==nodes[start].x||p.y!==nodes[start].y)result.push(id);}if(result.at(-1)!==end)result.push(end);
 for(let i=1;i<result.length;i++)edges.push([result[i-1],result[i]]);if(edges.length>10000)edges.splice(0,edges.length-10000);
 if(cache.size>256)cache.delete(cache.keys().next().value);cache.set(key,result);return [...result];
}
