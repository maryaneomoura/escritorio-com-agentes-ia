import {seatSockets} from './expanded-layout.mjs';
export function seatingPose(actor){
 const atDesk=actor.seated&&actor.node===actor.home;
 const socket=atDesk?seatSockets[actor.home]:null;
 const production=atDesk&&['desk-creative','desk-growth'].includes(actor.home);
 const height=80;
 const hipY=socket?.y??actor.position.y;
 return {x:socket?.x??actor.position.x,height,top:actor.seated?hipY-height*.78:actor.position.y-height,hipY,depth:socket?.depth??Math.round(actor.position.y),production,atDesk};
}
