export const WIDTH:number,HEIGHT:number;
export const rooms:{id:string;name:string;x:number;y:number;zoom:number}[];
export const nodes:Record<string,{x:number;y:number}>;
export const edges:[string,string][];
export const activities:Record<string,{label:string;targets:string[];duration:number;seated:boolean}>;
export const deskMasks:number[][][];
export const solidRects:number[][];
export function pathBetween(start:string,end:string,blockers?:{x:number;y:number}[]):string[];

export const openPlan:boolean;
export const partitionPolygons:number[][][];
export function walkable(point:{x:number;y:number},margin?:number):boolean;
export function clearSegment(a:{x:number;y:number},b:{x:number;y:number},margin?:number):boolean;

export const seatSockets:Record<string,{x:number;y:number;depth:number}>;
export const emptyStation:{x:number;y:number};
