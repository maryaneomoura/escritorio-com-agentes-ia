import {team,director} from './team';
export interface Agent {id:string;name:string;role:string;title:string|null;status:string;capabilities:string|null;pauseReason:string|null;errorReason:string|null;reportsTo:string|null}
export interface Issue {id:string;identifier:string;title:string;status:string;assigneeAgentId:string|null;updatedAt:string}
export interface Activity {id:string;action:string;actorType:string;actorId:string;agentId:string|null;entityType:string;entityId:string;createdAt:string}
export interface Approval {id:string;type:string;status:string;requestedByAgentId:string|null;createdAt:string;decisionNote:string|null}
export interface Run {summary:string|null;error:string|null;errorCode:string|null;exitCode:number|null;issueId:string|null;id:string;agentId:string;status:string;startedAt:string|null;finishedAt:string|null;createdAt:string}
export interface Snapshot {approvals:Approval[]|null;runs:Run[]|null;agents:Agent[];issues:Issue[]|null;activities:Activity[]|null;updatedAt:string;warnings:string[]}
export const statusLabels:Record<string,string>={idle:'Disponível',running:'Trabalhando',paused:'Pausado',error:'Erro',offline:'Offline',pending_approval:'Aguardando aprovação',terminated:'Encerrado'};
export const shortName=(a:Agent)=>team.find(p=>p.id===a.id)?.nome||a.name;
export const isCEO=(a:Agent)=>a.id===director.id;
