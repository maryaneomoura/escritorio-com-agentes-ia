import {seatingPose} from './seating-render.mjs';
import {useEffect,useLayoutEffect,useRef,useState,type CSSProperties} from 'react';
import type {Agent} from '../types';
import {shortName} from '../types';
import {statusPresentation,sceneTransform,unprojectPoint,type Camera} from '../scene-geometry.mjs';
import background from '../assets/cenario.png';
import {team,sheetOf} from '../team';
import {WIDTH,HEIGHT,rooms,deskMasks,activities} from './expanded-layout.mjs';
import {ExpandedEngine,labels,type ExpandedActor} from './expanded-engine.mjs';
import './expanded.css';

const members=team.map(p=>({id:p.id,name:p.nome,home:p.posto,room:p.sala,imagem:p.imagem}));
const lead=members.find(m=>m.imagem==='campanhas')||members[0];
function ActorSprite({actor,agent,selected,stale,onSelect}:{actor:ExpandedActor;agent:Agent|undefined;selected:boolean;stale:boolean;onSelect:(id:string)=>void}){
 const moving=actor.state==='walking'||actor.state==='returning';
 const isSeated=actor.seated;
 // Quadro 0: sentado. Quadros 1 a 4: caminhada.
 const sheet=sheetOf(actor.imagem);
 const {x,y,width:bw,height:bh}=sheet.frames[isSeated?0:moving?1+Math.floor(actor.stateTime*8)%4:2];
 const placement=seatingPose(actor);
 const scale=placement.height/bh;
 const top=placement.top;
 const flip=actor.flip;
 const status=statusPresentation(agent?.status,stale),name=agent?shortName(agent):actor.name;
 const pose:CSSProperties={width:bw*scale,height:bh*scale,backgroundImage:`url(${sheet.src})`,backgroundSize:`${sheet.width*scale}px ${sheet.height*scale}px`,backgroundPosition:`${-x*scale}px ${-y*scale}px`,transform:flip?'scaleX(-1)':undefined};
 return <div className={`expanded-actor ${selected?'selected':''}`} data-expanded-actor={actor.id} data-visual-state={actor.state} style={{left:placement.x-bw*scale/2,top,zIndex:placement.depth}}>
  <button className="expanded-sprite" style={pose} aria-label={`${name} · ${labels[actor.state]} · ${status.label}`} title={`${name}: ${labels[actor.state]} (visual) · ${status.label} (Paperclip)`} onClick={()=>onSelect(actor.id)}/>
  <span className={`expanded-status scene-status-${status.tone}`} aria-hidden="true"/>
  <span className="expanded-name">{actor.name}<small>{labels[actor.state]}</small></span>
 </div>;
}

export function ExpandedOffice({agents,selected,onSelect,stale}:{agents:Agent[];selected:string|null;onSelect:(id:string)=>void;stale:boolean}){
 const engine=useRef<ExpandedEngine|null>(null);if(!engine.current)engine.current=new ExpandedEngine(members);
 const [snapshot,setSnapshot]=useState(()=>engine.current!.snapshot());
 const [paused,setPaused]=useState(false),[speed,setSpeed]=useState(1),[bubbles,setBubbles]=useState(true),[names,setNames]=useState(true);
 const [notice,setNotice]=useState('Escolha duas pessoas para iniciar uma conversa ou observe os encontros espontâneos.');
 const [first,setFirst]=useState(lead.id),[second,setSecond]=useState(members.find(m=>m.id!==lead.id)!.id),[place,setPlace]=useState('meeting');
 const [room,setRoom]=useState('all'),[camera,setCamera]=useState<Camera>({x:WIDTH/2,y:HEIGHT/2,zoom:1});
 const [size,setSize]=useState({width:1,height:1}),[dragging,setDragging]=useState(false),[imageError,setImageError]=useState(false);
 const viewport=useRef<HTMLDivElement>(null),container=useRef<HTMLElement>(null);
 const pointers=useRef(new Map<number,{x:number;y:number}>());
 const gesture=useRef<{camera:Camera;x:number;y:number;distance:number;scale:number}|null>(null);
 const transform=sceneTransform(size,{width:WIDTH,height:HEIGHT},camera),current=useRef({camera,transform,size});current.current={camera,transform,size};
 useLayoutEffect(()=>{const el=viewport.current;if(!el)return;let wasNarrow=false;const observer=new ResizeObserver(([e])=>{setSize({width:e.contentRect.width,height:e.contentRect.height});const narrow=window.matchMedia('(max-width:760px)').matches;if(narrow&&!wasNarrow){const r=rooms.find(r=>r.id==='marketing')!;setRoom('marketing');setCamera({x:r.x,y:r.y,zoom:r.zoom});}wasNarrow=narrow;});observer.observe(el);return()=>observer.disconnect();},[]);
 useEffect(()=>{if(paused)return;let raf=0,last=0,lastRender=0;const tick=(now:number)=>{if(document.hidden){last=0;raf=requestAnimationFrame(tick);return;}if(last){let remaining=Math.min(.1,(now-last)/1000)*speed;while(remaining>0){const delta=Math.min(.1,remaining);engine.current!.step(delta);remaining-=delta;}}last=now;if(now-lastRender>40){setSnapshot(engine.current!.snapshot());lastRender=now;}raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);},[paused,speed]);
 const focusRoom=(id:string)=>{const r=rooms.find(r=>r.id===id)!;setRoom(id);setCamera({x:r.x,y:r.y,zoom:r.zoom});};
 const zoomAt=(requested:number,point?:{x:number;y:number})=>{const {camera:c,transform:t,size:s}=current.current;const p=point||{x:s.width/2,y:s.height/2},world=unprojectPoint(p,t),zoom=Math.max(.8,Math.min(5,requested)),scale=sceneTransform(s,{width:WIDTH,height:HEIGHT},{...c,zoom}).scale;setCamera({x:world.x-(p.x-s.width/2)/scale,y:world.y-(p.y-s.height/2)/scale,zoom});};
 useEffect(()=>{const el=viewport.current;if(!el)return;const wheel=(e:WheelEvent)=>{e.preventDefault();const rect=el.getBoundingClientRect();zoomAt(current.current.camera.zoom*Math.exp(-e.deltaY*.002),{x:e.clientX-rect.left,y:e.clientY-rect.top});};el.addEventListener('wheel',wheel,{passive:false});return()=>el.removeEventListener('wheel',wheel);},[]);
 const begin=()=>{const points=[...pointers.current.values()];if(!points.length){gesture.current=null;setDragging(false);return;}const p=points.length>1?{x:(points[0].x+points[1].x)/2,y:(points[0].y+points[1].y)/2}:points[0];gesture.current={camera:current.current.camera,x:p.x,y:p.y,distance:points.length>1?Math.hypot(points[0].x-points[1].x,points[0].y-points[1].y):0,scale:current.current.transform.scale};setDragging(true);};
 const end=(id:number)=>{pointers.current.delete(id);begin();};
 const request=(type:string,ids:string[])=>{const result=engine.current!.request(type,ids);setNotice(result.message);setSnapshot(engine.current!.snapshot());if(result.ok)setPaused(false);};
 const callMeeting=()=>{const free=engine.current!.actors.filter(a=>a.state==='working');const chosen=['ceo','marketing','commercial','production'].map(r=>r==='marketing'?(free.find(a=>a.id===lead.id)||free.find(a=>a.room===r)):free.find(a=>a.room===r)).filter(Boolean);if(chosen.length<2){setNotice('Aguarde pelo menos duas pessoas voltarem aos postos.');return;}request('meeting',chosen.map(a=>a!.id));focusRoom('meeting');};
 return <section className="expanded-office" ref={container} aria-label="Escritório aberto com dezesseis personagens">
  <div className="expanded-heading"><div><span className="eyebrow">ESCRITÓRIO VIRTUAL</span><h2>Mais espaço para as ideias se encontrarem.</h2><p>7 ambientes · {members.length} integrantes · encontros entre setores</p></div><button className="expanded-button" onClick={()=>{if(document.fullscreenElement)void document.exitFullscreen();else void container.current?.requestFullscreen().catch(()=>setNotice('O navegador não permitiu tela cheia. Você pode ampliar pelo zoom.'));}}>⛶ Tela cheia</button></div>
  <div className="expanded-room-tabs" role="group" aria-label="Áreas do escritório aberto">{rooms.map(r=><button key={r.id} aria-pressed={room===r.id} onClick={()=>focusRoom(r.id)}>{r.name}</button>)}</div>
  <div className={`expanded-viewport ${dragging?'dragging':''} ${names?'show-names':''} ${transform.scale<.45?'compact-overview':''}`} ref={viewport} style={{'--map-aspect':`${WIDTH} / ${HEIGHT}`} as CSSProperties} role="region" tabIndex={0} aria-label="Planta aberta: arraste para explorar, use as setas para mover e mais ou menos para ampliar"
   onKeyDown={e=>{if(e.target!==e.currentTarget)return;const moves:Record<string,[number,number]>={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};if(moves[e.key]){e.preventDefault();const [x,y]=moves[e.key];setCamera(c=>({...c,x:c.x+x*70/transform.scale,y:c.y+y*70/transform.scale}));}if(['+','=','-'].includes(e.key)){e.preventDefault();zoomAt(camera.zoom*(e.key==='-'?.8:1.25));}if(e.key==='Home'){e.preventDefault();focusRoom('all');}}}
   onPointerDown={e=>{if(e.button!==0||(e.target as Element).closest('button'))return;e.preventDefault();pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});e.currentTarget.setPointerCapture(e.pointerId);begin();}}
   onPointerMove={e=>{if(!pointers.current.has(e.pointerId)||!gesture.current)return;pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});const g=gesture.current,points=[...pointers.current.values()],p=points.length>1?{x:(points[0].x+points[1].x)/2,y:(points[0].y+points[1].y)/2}:points[0];const zoom=Math.max(.8,Math.min(5,points.length>1&&g.distance?g.camera.zoom*Math.hypot(points[0].x-points[1].x,points[0].y-points[1].y)/g.distance:g.camera.zoom));const rect=e.currentTarget.getBoundingClientRect(),scale=g.scale*zoom/g.camera.zoom;setCamera({zoom,x:g.camera.x+(g.x-rect.left-size.width/2)/g.scale-(p.x-rect.left-size.width/2)/scale,y:g.camera.y+(g.y-rect.top-size.height/2)/g.scale-(p.y-rect.top-size.height/2)/scale});}}
   onPointerUp={e=>end(e.pointerId)} onPointerCancel={e=>end(e.pointerId)} onLostPointerCapture={e=>end(e.pointerId)}>
   <div className="expanded-stage" style={{width:WIDTH,height:HEIGHT,transform:`translate(${transform.x}px,${transform.y}px) scale(${transform.scale})`,'--inverse-scale':1/transform.scale} as CSSProperties}>
    <img className="expanded-background" src={background} width={WIDTH} height={HEIGHT} alt="Planta do escritório com duas ilhas de mesas, reunião, estúdio, café e duas salas" draggable={false} onError={()=>setImageError(true)}/>
    {snapshot.actors.map(a=><ActorSprite key={a.id} actor={a} agent={agents.find(p=>p.id===a.id)} selected={selected===a.id} stale={stale} onSelect={onSelect}/>)}
    {deskMasks.map((poly,i)=><img key={i} className="expanded-furniture" src={background} alt="" draggable={false} style={{zIndex:Math.max(...poly.map(p=>p[1])),clipPath:`polygon(${poly.map(p=>`${p[0]/WIDTH*100}% ${p[1]/HEIGHT*100}%`).join(',')})`}}/>)}
   </div>
   {bubbles&&snapshot.bubbles.map(b=>{const a=snapshot.actors.find(a=>a.id===b.id)!;const placement=seatingPose(a);const x=transform.x+placement.x*transform.scale,y=transform.y+(placement.top-12)*transform.scale;if(x<0||x>size.width||y<0||y>size.height)return null;return <div className="expanded-bubble" key={b.id} style={{left:Math.max(110,Math.min(size.width-110,x)),top:Math.max(55,y)}}><strong>{a.name}<small>DIÁLOGO SIMULADO</small></strong><p>{b.text}</p></div>;})}
   <div className="expanded-map-hint">{paused?'Ⅱ Pausado':'● Escritório vivo'}<small>{snapshot.actors.filter(a=>a.state==='working').length} nos postos · {snapshot.actors.filter(a=>a.state!=='working').length} em interação</small></div>
   {imageError&&<p className="expanded-image-error" role="alert">Não foi possível carregar a planta. Recarregue a página.</p>}
  </div>
  <div className="expanded-map-controls"><span>Arraste para explorar · Role ou use pinça para ampliar · Clique nos personagens</span><div><button aria-label="Diminuir zoom da planta" onClick={()=>zoomAt(camera.zoom/1.25)}>−</button><span>{Math.round(camera.zoom*100)}%</span><button aria-label="Ampliar planta" onClick={()=>zoomAt(camera.zoom*1.25)}>+</button><button aria-label="Ver planta inteira" onClick={()=>focusRoom('all')}>⌖</button></div></div>
  <div className="expanded-life"><div className="expanded-life-heading"><div><span className="eyebrow">VIDA ENTRE AS SALAS</span><h3>As ideias também circulam.</h3></div><div className="expanded-playback"><button className="expanded-button" onClick={()=>setPaused(v=>!v)}>{paused?'Retomar interações':'Pausar interações'}</button><label>Ritmo <select value={speed} onChange={e=>setSpeed(Number(e.target.value))}><option value={.5}>Tranquilo</option><option value={1}>Normal</option><option value={2}>Rápido</option><option value={4}>Explorar · 4×</option></select></label></div></div>
   <div className="expanded-interaction-form"><label>Quem?<select aria-label="Primeiro participante" value={first} onChange={e=>setFirst(e.target.value)}>{members.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></label><label>Com quem?<select aria-label="Segundo participante" value={second} onChange={e=>setSecond(e.target.value)}>{members.filter(m=>m.id!==first).map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></label><label>Onde?<select aria-label="Local do encontro" value={place} onChange={e=>setPlace(e.target.value)}>{Object.entries(activities).filter(([,a])=>a.targets.length>=2).map(([id,a])=><option value={id} key={id}>{a.label}</option>)}</select></label><button className="expanded-button primary" onClick={()=>request(place,[first,second])}>Iniciar conversa</button><button className="expanded-button" onClick={callMeeting}>Chamar reunião entre setores</button></div>
   <p className="expanded-notice" role="status">{notice}</p><div className="expanded-toggles"><label><input type="checkbox" checked={bubbles} onChange={e=>setBubbles(e.target.checked)}/> Mostrar conversas</label><label><input type="checkbox" checked={names} onChange={e=>setNames(e.target.checked)}/> Mostrar nomes</label></div>
   {snapshot.log.length>0&&<details className="expanded-history"><summary>Encontros deste escritório</summary>{snapshot.log.slice(0,6).map((e,i)=><p key={`${e.at}-${i}`}>{Math.floor(e.at/60)}:{String(Math.floor(e.at%60)).padStart(2,'0')} de simulação · {e.text}</p>)}</details>}
   <p className="expanded-footnote">Movimentos, reuniões e falas são uma simulação local. Os estados reais vêm do Paperclip; uma conversa visual não inicia uma tarefa ou envia mensagens.</p>
  </div>
 </section>;
}
