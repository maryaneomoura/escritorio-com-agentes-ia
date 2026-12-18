export interface Member {id:string;name:string;home:string;room:string;imagem:string}
export interface ExpandedActor extends Member {node:string;position:{x:number;y:number};state:string;stateTime:number;seated:boolean;flip:boolean;route:string[]|null;returning:boolean;outings:number;target:string|null;eventId:number|null}
export interface ExpandedSnapshot {time:number;actors:ExpandedActor[];bubbles:{id:string;text:string}[];events:{id:number;type:string;ids:string[];started:number|null}[];log:{at:number;text:string}[]}
export const labels:Record<string,string>;
export class ExpandedEngine {constructor(members:Member[],options?:{random?:()=>number;automatic?:boolean});actors:ExpandedActor[];time:number;request(type:string,ids:string[]):{ok:boolean;message:string};step(dt:number):void;snapshot():ExpandedSnapshot}
