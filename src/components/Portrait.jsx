import {motion,useMotionValue,useSpring,useReducedMotion} from 'framer-motion';

export default function Portrait() {
  const reduced=useReducedMotion();
  const x=useMotionValue(0);
  const y=useMotionValue(0);
  const rotateX=useSpring(x,{stiffness:110,damping:23});
  const rotateY=useSpring(y,{stiffness:110,damping:23});
  function move(event) {
    if(reduced||event.pointerType==='touch')return;
    const box=event.currentTarget.getBoundingClientRect();
    x.set(-((event.clientY-box.top)/box.height-.5)*9);
    y.set(((event.clientX-box.left)/box.width-.5)*11);
  }
  function reset(){x.set(0);y.set(0)}
  return <div className="portrait-stage" onPointerMove={move} onPointerLeave={reset}>
    <motion.div className="portrait-float" animate={reduced?{y:0}:{y:[0,-9,0]}} transition={{duration:6,repeat:Infinity,ease:'easeInOut'}}>
      <motion.div className="portrait-card" style={{rotateX:reduced?0:rotateX,rotateY:reduced?0:rotateY}}>
        <div className="portrait-depth" aria-hidden="true"/>
        <img className="hero-portrait" src="/gourav-portrait.jpeg" alt="Gourav Rathi wearing glasses and headphones, seated at his developer workspace" width="1330" height="1182" fetchPriority="high" draggable="false"/>
        <div className="portrait-gloss" aria-hidden="true"/>
      </motion.div>
    </motion.div>
  </div>;
}
