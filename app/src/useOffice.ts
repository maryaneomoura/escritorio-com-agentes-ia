import {useCallback,useEffect,useRef,useState} from 'react';
import type {Snapshot} from './types';
export function useOffice(){
 const [data,setData]=useState<Snapshot|null>(null),[error,setError]=useState<string|null>(null),[loading,setLoading]=useState(true);
 const [now,setNow]=useState(Date.now());
 useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),15000);return()=>clearInterval(timer);},[]);
 const busy=useRef(false), controller=useRef<AbortController|null>(null);
 const refresh=useCallback(async()=>{
   if(busy.current)return;busy.current=true;setLoading(true);
   const request=new AbortController();controller.current=request;
   const timer=setTimeout(()=>request.abort(),12000);
   try {const res=await fetch('/api/office',{signal:request.signal,cache:'no-store'});const result=await res.json();if(!res.ok)throw new Error(result.error||'Conexão indisponível');setData(result);setError(null);}
   catch(e){if(!request.signal.aborted)setError(e instanceof Error?e.message:'Conexão indisponível');else setError('Tempo de conexão excedido.');}
   finally {clearTimeout(timer);busy.current=false;setLoading(false);}
 },[]);
 useEffect(()=>{void refresh();const timer=setInterval(()=>{if(!document.hidden)void refresh();},15000);const onVisible=()=>{if(!document.hidden)void refresh();};document.addEventListener('visibilitychange',onVisible);return()=>{clearInterval(timer);controller.current?.abort();document.removeEventListener('visibilitychange',onVisible);};},[refresh]);
 return {data,error,loading,refresh,stale:!!error||!data||now-Date.parse(data.updatedAt)>45000};
}
