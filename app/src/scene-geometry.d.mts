export interface Point {x:number;y:number}
export interface Size {width:number;height:number}
export interface Camera extends Point {zoom:number}
export interface Transform extends Point {scale:number}
export function clampZoom(value:number):number;
export function sceneTransform(viewport:Size,scene:Size,camera:Camera):Transform;
export function projectPoint(point:Point,transform:Transform):Point;
export function unprojectPoint(point:Point,transform:Transform):Point;
export function statusPresentation(status?:string,stale?:boolean):{tone:string;symbol:string;label:string};
