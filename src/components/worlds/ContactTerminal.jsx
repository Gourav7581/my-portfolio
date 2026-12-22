import {quickView} from '../cinematic/scenes';
import {profile} from '../../profile';
import {useEffect,useRef,useState} from 'react';
import {useInView} from 'framer-motion';
import {ArrowRight,ArrowUpRight,Phone,MapPin} from 'lucide-react';
import {Heading,Reveal,Button} from '../UI';
import SceneView from './SceneView';
const transcript='$ whoami\ngourav-rathi\n$ role\n' + profile.role + '\n$ status\nAvailable for opportunities\n$ connect\nLet\'s build something meaningful.';
export default function ContactTerminal(){
 const ref=useRef(),timer=useRef();const visible=useInView(ref,{amount:.15});const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);const [count,setCount]=useState(0);const [opening,setOpening]=useState(false);
 useEffect(()=>{const q=matchMedia('(prefers-reduced-motion: reduce)');const f=()=>setReduced(q.matches);q.addEventListener('change',f);return()=>q.removeEventListener('change',f)},[]);
 useEffect(()=>{if(quickView||!visible||reduced||count>=transcript.length)return;const t=setInterval(()=>setCount(n=>Math.min(n+3,transcript.length)),40);return()=>clearInterval(t)},[visible,reduced,count>=transcript.length]);
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 function email(event){if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();setOpening(true);clearTimeout(timer.current);timer.current=setTimeout(()=>{window.location.href='mailto:grprem75@gmail.com'},quickView||reduced?0:350)}
 const text=opening?'$ open email\nOpening mail...':reduced?transcript:transcript.slice(0,count);
 return <section ref={ref} id="contact" className="section contact-section"><div className="container contact-grid"><Reveal><Heading label="LET'S CONNECT" title={<>Great things start<br/>with a conversation<span className="accent">.</span></>}/><p>Have a project, opportunity, or idea in mind?<br/>Let's connect and create something meaningful.</p><a className="contact-email" href="mailto:grprem75@gmail.com" onClick={email}>grprem75@gmail.com <ArrowUpRight/></a><div className="contact-details"><a href="tel:+919571070183"><Phone size={15}/> +91 95710 70183</a><span><MapPin size={15}/> Bikaner, Rajasthan</span></div><div className="contact-actions"><a className="button email-action" href="mailto:grprem75@gmail.com" onClick={email}>Email Me <ArrowRight size={16}/></a><Button href={profile.resume} secondary external>View Resume</Button></div><p className="mail-status" role="status">{opening?'Opening your email app…':''}</p></Reveal><div><SceneView kind="contact" text={text}/><pre className="sr-only">{transcript}</pre></div></div></section>;
}
