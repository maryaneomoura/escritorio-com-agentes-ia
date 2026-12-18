import {Portrait} from '../Portrait';
import {useState} from 'react';
import {marketing as team,team as everyone} from '../team';
import {shortName,statusLabels,type Snapshot} from '../types';
import './marketing.css';
const lead=team.find(m=>m.imagem==='campanhas')||team[0];
const partners=everyone.filter(p=>['propostas','crescimento'].includes(p.imagem));

export function Marketing({snapshot,stale,onSelect}:{snapshot:Snapshot|null;stale:boolean;onSelect:(id:string)=>void}){
 const [selected,setSelected]=useState(lead.id);
 const member=team.find(m=>m.id===selected)!;
 const agent=snapshot?.agents.find(a=>a.id===selected);
 const tasks=snapshot?.issues?.filter(t=>t.assigneeAgentId===selected);
 return <section className="listing-card marketing">
  <div className="marketing-heading"><div><span className="eyebrow">DEPARTAMENTO DE MARKETING</span><h2>Grandes ideias. Uma equipe inteira.</h2><p>Publicidade, estratégia e criação para transformar seu objetivo em campanha.</p></div><span className="marketing-count">{String(team.length).padStart(2,'0')}<span>INTEGRANTES</span></span></div>
  <ol className="marketing-flow" aria-label="Fluxo de marketing">{['Briefing','Estratégia','Produção','Revisão da direção','Acompanhamento'].map((s,i)=><li key={s}><b>0{i+1}</b>{s}</li>)}</ol>
  <p className="subtle"><strong>{lead.nome}</strong> coordena as campanhas.</p><div className="marketing-team">{[...team].sort((a,b)=>Number(b.id===lead.id)-Number(a.id===lead.id)).map(m=>{const real=snapshot?.agents.find(a=>a.id===m.id);return <button key={m.id} className="marketing-member" aria-pressed={selected===m.id} onClick={()=>setSelected(m.id)}><Portrait id={m.id}/><strong>{m.nome}</strong><span className="marketing-role">{m.funcao}</span><span className={`status status-${stale||!real?'unknown':real.status}`}><b/>{!real?'Sem leitura do Paperclip':stale?'Dados desatualizados':statusLabels[real.status]||real.status}</span></button>;})}</div>
  <article className="marketing-detail" aria-label={`Função de ${member.nome}`}><div><span className="eyebrow">SUA ESPECIALIDADE</span><h3>{member.nome}</h3><p>{member.missao}</p><h4>O que entrega</h4><p>{member.entrega}</p><p className="subtle">Responde à direção</p>{agent&&<button className="marketing-action" onClick={()=>onSelect(member.id)}>Abrir perfil e execuções ↗</button>}<a className="marketing-link" href={`http://127.0.0.1:3100/agents/${member.id}`} target="_blank" rel="noreferrer">Abrir no Paperclip ↗</a></div><div><h4>Tarefas atribuídas</h4>{tasks===undefined?<p className="subtle">Consulta de tarefas indisponível.</p>:tasks.length===0?<p className="subtle">Nenhuma tarefa atribuída nesta consulta.</p>:tasks.map(t=><div className="issue" key={t.id}><small>{t.identifier} · {t.status}</small><p>{t.title}</p></div>)}<h4>Para começar</h4><p>Envie objetivo, produto, público, canais, prazo e materiais disponíveis. A equipe prepara os entregáveis para sua revisão.</p><p className="subtle">O cadastro não inicia execuções. As demandas são atribuídas e iniciadas manualmente no Paperclip.</p></div></article>
  <div className="marketing-support"><strong>Em parceria com a equipe comercial</strong><p>{partners.map(p=>snapshot?.agents.some(a=>a.id===p.id)?<button key={p.id} onClick={()=>onSelect(p.id)}>{p.nome} · {p.funcao} ↗</button>:<span key={p.id}>{p.nome} · {p.funcao}</span>)}</p><small>Publicações e investimentos continuam sujeitos à sua autorização.</small></div>
 </section>;
}
