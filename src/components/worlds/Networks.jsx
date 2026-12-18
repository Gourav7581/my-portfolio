import {useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import {skills} from '../../data';
import {Ball,Block,Panel,Cable,Packet,NodeLift,coral} from './Primitives';
const systems=[['React','Frontend'],['Node.js','Backend'],['MongoDB','Database'],['JavaScript','Language'],['API','Integration'],['Git','Version control'],['Database','Persistence'],['Mobile','Cross-platform']];
export function CodeUniverse({reduced,onInspect,inspected=''}) {
 const graph=useRef(),core=useRef();
 useFrame(({clock})=>{graph.current.rotation.y=reduced?0:Math.sin(clock.elapsedTime*.16)*.12;core.current.rotation.y=reduced?.2:clock.elapsedTime*.10;core.current.rotation.z=.22});
 return <group ref={graph}>
  <group ref={core}><mesh><octahedronGeometry args={[.64,0]}/><meshStandardMaterial color="#ef8d98" metalness={.4} roughness={.3} emissive={coral} emissiveIntensity={.12}/></mesh></group>
  <Panel title="</>" width={.65} height={.32} position={[0,0,.65]} font={125}/>
  {systems.map(([name,meaning],i)=>{const a=i*Math.PI/4;const p=[Math.cos(a)*1.9,Math.sin(a)*1.47,Math.sin(a*2)*.32];const path=[[0,0,0],[p[0]*.5,p[1]*.6,.15],p];return <group key={name}>
    <Cable points={path} color={inspected.startsWith(name)?coral:'#eaa7af'}/><Packet points={path} reduced={reduced} offset={i/8}/>
    <NodeLift position={p} selected={inspected.startsWith(name)} reduced={reduced} onInspect={()=>onInspect(`${name} · ${meaning}`)} onClear={()=>onInspect('')}>
     <Block size={[.94,.45,.16]} color="#f6d9db"><Panel title={name} width={.86} height={.38} position={[0,0,.09]} font={55}/></Block>
    </NodeLift>
  </group>})}
 </group>;
}
export function TechnologyNetwork({reduced,selected='Frontend',onInspect,inspected=''}) {
 const orbit=useRef(),core=useRef();const category=skills.find(s=>s.title===selected)||skills[0];
 useFrame(({clock})=>{orbit.current.rotation.z=reduced?0:Math.sin(clock.elapsedTime*.17)*.05;core.current.rotation.y=reduced?0:clock.elapsedTime*.13});
 return <group>
  <group ref={core}><mesh><icosahedronGeometry args={[.63,1]}/><meshStandardMaterial color="#f1c8ce" wireframe/></mesh><Ball size={.43} color="#e98391" glow/></group>
  <Panel title="</>" width={1.12} height={.4} position={[0,0,.7]} font={66}/>
  <group ref={orbit}>{category.items.map((name,i)=>{const a=Math.PI*.5+i*Math.PI*2/category.items.length;const p=[Math.cos(a)*1.70,Math.sin(a)*1.44,Math.sin(a)*.2];const path=[[0,0,0],[p[0]*.6,p[1]*.5,-.12],p];return <group key={name}>
    <Cable points={path} color={inspected.startsWith(name)?coral:'#b6c5cf'}/><Packet points={path} reduced={reduced} offset={i*.16} color="#6d9aab"/>
    <NodeLift position={p} selected={inspected.startsWith(name)} reduced={reduced} onInspect={()=>onInspect(`${name} · ${category.title} development`)} onClear={()=>onInspect('')}>
     <Ball size={.20} color={i%2?'#729fa9':'#e38a97'}/><Panel title={name} width={1.05} height={.34} position={[0,-.34,.17]} font={48}/>
    </NodeLift>
  </group>})}</group>
 </group>;
}
