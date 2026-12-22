import {quickView} from '../cinematic/scenes';
import React,{lazy,Suspense,useEffect,useRef,useState} from 'react';
import './worlds.css';
const SceneCanvas=lazy(()=>import('./SceneCanvas'));
const descriptions={about:'Connected code architecture',skills:'Interactive technology network',experience:'Developer career timeline',education:'BCA and MCA knowledge stack',contact:'Developer terminal',travel:'ExplorePlace discovery map',music:'Music Studio headphones and audio waveform',careers:'NILE recruitment workflow',shop:'ShopNest product collection and shopping bag',code:'CodeBuddy connected services',tickets:'Ticket Tracker status workflow',spotify:'PB Spotify albums and audio waveform'};
class Boundary extends React.Component{state={error:false};static getDerivedStateFromError(){return{error:true}}render(){return this.state.error?<div className="world-error">{this.props.description}</div>:this.props.children}}
export default function SceneView(props){
  return quickView ? null : <InteractiveScene {...props}/>;
}
function InteractiveScene({kind,selected,onInspect=()=>{},text=''}){
 const ref=useRef(),pointer=useRef({x:0,y:0}),progress=useRef(0);
 const [visible,setVisible]=useState(false),[active,setActive]=useState(true),[compact,setCompact]=useState(()=>innerWidth<600),[reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[info,setInfo]=useState('');
 useEffect(()=>{const m=matchMedia('(max-width:599px)'),r=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>{setCompact(m.matches);setReduced(r.matches)};m.addEventListener('change',update);r.addEventListener('change',update);
 const o=new IntersectionObserver(([e])=>setVisible(e.isIntersecting),{rootMargin:'100px'});o.observe(ref.current);const hidden=()=>setActive(!document.hidden);document.addEventListener('visibilitychange',hidden);

 return () => {
   o.disconnect();
   m.removeEventListener('change', update);
   r.removeEventListener('change', update);
   document.removeEventListener('visibilitychange', hidden);
 };
 }, []);
 useEffect(() => {
   if (!visible || reduced || !active) return;
   const scroll=()=>{const b=ref.current.getBoundingClientRect();progress.current=Math.max(0,Math.min(1,(innerHeight-b.top)/(innerHeight+b.height)))};window.addEventListener('scroll',scroll,{passive:true});scroll();return () => window.removeEventListener('scroll', scroll);
 }, [visible, reduced, active]);
 function inspect(message){setInfo(message);onInspect(message)}
 return <div ref={ref} className={`section-world section-world-${kind}`} data-scene={kind} data-selection={selected??''} onPointerMove={e=>{if(reduced)return;const b=e.currentTarget.getBoundingClientRect();pointer.current={x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2}}} onPointerLeave={()=>{pointer.current={x:0,y:0};setInfo('')}}>
  <div className="world-stage" role="img" aria-label={descriptions[kind]}><Boundary description={descriptions[kind]}>{visible&&<Suspense fallback={<span className="world-loading">Loading {descriptions[kind].toLowerCase()}…</span>}><SceneCanvas kind={kind} selected={selected} text={text} inspected={info} onInspect={inspect} pointer={pointer} progress={progress} compact={compact} reduced={reduced} active={active}/></Suspense>}</Boundary></div>
  {kind==='about'&&<div className="node-controls" aria-label="Explore code architecture">{['React','Node.js','MongoDB','JavaScript','API','Git','Database','Mobile'].map(name=><button key={name} onFocus={()=>inspect(name+' · '+({React:'Frontend','Node.js':'Backend',MongoDB:'Database',JavaScript:'Language',API:'Integration',Git:'Version control',Database:'Persistence',Mobile:'Cross-platform'}[name]))} onClick={()=>inspect(name)}>{name}</button>)}</div>}
  <div className="world-inspection" role="status">{info||(kind==='skills'?`${selected} · Hover a node to explore`:kind==='about'?'One connected system. Many possibilities.':'')}</div>
 </div>;
}
