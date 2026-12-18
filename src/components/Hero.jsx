import React,{lazy,Suspense,useCallback,useEffect,useRef,useState} from 'react';
import {motion,useScroll} from 'framer-motion';
import {ArrowDown,Mouse} from 'lucide-react';
import {Button,TechMark} from './UI';
import './hero/hero.css';
const HeroScene=lazy(()=>import('./hero/HeroScene'));
class SceneBoundary extends React.Component {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?<img className="world-fallback" src="/gourav-cutout.png" alt="Gourav at his workspace"/>:this.props.children}
}
export default function Hero() {
  const section=useRef();const pointer=useRef({x:0,y:0});const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [compact,setCompact]=useState(()=>window.innerWidth<600);
  const [active,setActive]=useState(true);const [loaded,setLoaded]=useState(false);
  const {scrollYProgress}=useScroll({target:section,offset:['start start','end start']});
  const ready=useCallback(()=>setLoaded(true),[]);
  useEffect(()=>{
    const motionQuery=matchMedia('(prefers-reduced-motion: reduce)');const motionUpdate=()=>setReduced(motionQuery.matches);motionQuery.addEventListener('change',motionUpdate);
    const media=matchMedia('(max-width:599px)');const update=()=>setCompact(media.matches);media.addEventListener('change',update);
    let inView=true;const visibility=()=>setActive(inView&&!document.hidden);
    const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;visibility()},{rootMargin:'100px'});observer.observe(section.current);
    document.addEventListener('visibilitychange',visibility);
    return()=>{motionQuery.removeEventListener('change',motionUpdate);observer.disconnect();media.removeEventListener('change',update);document.removeEventListener('visibilitychange',visibility)};
  },[]);
  function move(event){if(reduced)return;const box=event.currentTarget.getBoundingClientRect();pointer.current={x:Math.max(-1,Math.min(1,(event.clientX-box.left)/box.width*2-1)),y:Math.max(-1,Math.min(1,1-(event.clientY-box.top)/box.height*2))}}
  function reset(){pointer.current={x:0,y:0}}
  return <section id="home" ref={section} className="hero hero-world">
    <div className="hero-orbit" aria-hidden="true"/>
    <div className="container hero-grid">
      <motion.div className="hero-copy" initial={reduced?false:{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:.65}}>
        <span className="intro-label"><span/>HELLO, I'M GOURAV</span>
        <h1>GOURAV<br/><span>RATHI<span className="heading-dot">.</span></span></h1>
        <h2>Web & Mobile Application Developer</h2>
        <p className="hero-description">I build responsive web and mobile applications with modern technologies, focusing on scalable solutions, clean user experiences, and real-world functionality.</p>
        <div className="hero-actions"><Button href="#projects">View My Work</Button><Button href="#contact" secondary>Let's Connect</Button><Button href="/resume/GouravRathi.pdf" secondary external>View Resume</Button></div>
        <div className="hero-tech">{['React','React Native','Node.js','MongoDB'].map(name=><div key={name}><TechMark name={name}/><span>{name}</span></div>)}</div>
      </motion.div>
      <div className="hero-visual world-visual" onPointerMove={move} onPointerLeave={reset} onPointerUp={event=>{if(event.pointerType==='touch')reset()}}>
        <span className="visual-note">MY SPACE TO BUILD & CREATE</span>
        <div className="world-halo" aria-hidden="true"/>
        <div className="world-canvas" role="img" aria-label="Interactive 2.5D workspace with Gourav's photo and a 3D developer desk" data-ready={loaded}>
          <SceneBoundary><Suspense fallback={null}><HeroScene reduced={reduced} compact={compact} pointer={pointer} progress={scrollYProgress} active={active} onReady={ready}/></Suspense></SceneBoundary>
          {!loaded&&<img className="world-placeholder" src="/gourav-cutout.png" alt="" aria-hidden="true"/>}
        </div>
        <div className="world-caption"><span/>{compact?'A little curiosity. A world of possibilities.':'A little curiosity. A world of possibilities.'}</div>
      </div>
    </div>
    <a className="scroll-cue" href="#about"><Mouse size={21}/><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
    <span className="hero-side-label">DESIGN MINDED. DEVELOPMENT DRIVEN.</span>
  </section>;
}

