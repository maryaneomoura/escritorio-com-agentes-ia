import equipe from './equipe.json';
import sprites from './sprites.json';
export type Pessoa=typeof equipe[number];
export const team:Pessoa[]=equipe;
export const marketing=team.filter(p=>p.equipe==='marketing');
export const director=team.find(p=>p.equipe==='direcao')!;
export interface Frame {x:number;y:number;width:number;height:number}
export interface Sheet {width:number;height:number;frames:Frame[]}
const files=import.meta.glob<string>('./assets/personagens/*.png',{eager:true,query:'?url',import:'default'});
export const sheetOf=(imagem:string)=>({src:files[`./assets/personagens/${imagem}.png`],...(sprites as Record<string,Sheet>)[imagem]});
