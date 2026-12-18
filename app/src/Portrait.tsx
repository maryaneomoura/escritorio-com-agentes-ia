import type {CSSProperties} from 'react';
import {team,sheetOf} from './team';
// Retrato recortado do primeiro quadro (sentado) da folha do personagem.
export function Portrait({id,name='',large=false}:{id:string;name?:string;large?:boolean}){
 const size=large?76:42,person=team.find(p=>p.id===id);
 if(!person)return <span className={`scene-avatar ${large?'large':''}`} style={{width:size,height:size,color:'#fff',display:'inline-flex',alignItems:'center',justifyContent:'center'}} aria-hidden="true">{name.slice(0,1)}</span>;
 const sheet=sheetOf(person.imagem),f=sheet.frames[0],scale=size/Math.max(f.width*1.1,f.height*.75);
 const style:CSSProperties={width:size,height:size,backgroundImage:`url(${sheet.src})`,backgroundSize:`${sheet.width*scale}px ${sheet.height*scale}px`,backgroundPosition:`${size/2-(f.x+f.width/2)*scale}px ${size*.06-f.y*scale}px`,backgroundColor:'#e6deca',display:'inline-block'};
 return <span className={`scene-avatar ${large?'large':''}`} style={style} aria-hidden="true"/>;
}
