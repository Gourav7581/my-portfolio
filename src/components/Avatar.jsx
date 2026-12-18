import {useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import {RoundedBox, Float} from '@react-three/drei';
import * as THREE from 'three';
import Surface from './Surface';

const skin = '#bf805d';
const hair = '#211b1b';
function Oval({position,scale,color,rotation=[0,0,0],roughness=.65}) {
  return <mesh position={position} scale={scale} rotation={rotation}><sphereGeometry args={[1,32,24]}/><meshStandardMaterial color={color} roughness={roughness}/></mesh>;
}
function Stroke({points,color=hair,width=.025}) {
  const curve = new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
  return <mesh><tubeGeometry args={[curve,24,width,8,false]}/><meshStandardMaterial color={color} roughness={.5}/></mesh>;
}
function Glasses() {
  return <group position={[0,.13,.625]}>
    {[-1,1].map(side=><group key={side} position={[side*.30,0,0]}>
      <mesh><torusGeometry args={[.235,.021,10,48]}/><meshStandardMaterial color="#27262b" metalness={.65} roughness={.3}/></mesh>
      <mesh position={[0,0,-.006]}><circleGeometry args={[.214,40]}/><meshStandardMaterial color="#d1e9e6" transparent opacity={.09} roughness={.15} depthWrite={false}/></mesh>
      <Stroke points={[[side*.22,.055,0],[side*.31,.06,-.12],[side*.37,.04,-.47]]} width={.018}/>
    </group>)}
    <Stroke points={[[-.075,.035,0],[0,.065,.035],[.075,.035,0]]} width={.018}/>
  </group>;
}
function Head({head,eyes}) {
  return <group ref={head} position={[0,2.43,0]}>
    <Oval scale={[.64,.83,.56]} color={skin}/>
    <Oval position={[0,-.30,.02]} scale={[.54,.48,.49]} color={skin}/>
    {[-1,1].map(side=><group key={side}>
      <Oval position={[side*.63,-.02,0]} scale={[.12,.22,.10]} color={skin}/>
      <Oval position={[side*.66,-.02,.07]} scale={[.057,.13,.027]} color="#a2674e"/>
      <Oval position={[side*.31,.32,.49]} scale={[.23,.046,.05]} color={hair} rotation={[0,0,side*-.08]}/>
    </group>)}
    <group ref={eyes} position={[0,.14,.50]}>{[-1,1].map(side=><group key={side} position={[side*.30,0,0]}>
      <Oval scale={[.125,.075,.075]} color="#fff7ef"/>
      <Oval position={[0,0,.069]} scale={[.050,.052,.018]} color="#3d2a24"/>
      <Oval position={[0,0,.083]} scale={[.024,.032,.012]} color="#17151a"/>
      <Oval position={[-.013,.018,.094]} scale={[.012,.013,.008]} color="#fff"/>
    </group>)}</group>
    <Oval position={[0,-.05,.555]} scale={[.107,.19,.15]} color={skin}/>
    <Oval position={[0,-.14,.62]} scale={[.13,.085,.085]} color="#c58a68"/>
    <Oval position={[0,-.40,.34]} scale={[.43,.27,.24]} color={hair}/>
    <Oval position={[0,-.33,.525]} scale={[.28,.125,.045]} color="#824936"/>
    <Oval position={[0,-.325,.565]} scale={[.23,.047,.016]} color="#fff6e6"/>
    {[-1,1].map(side=><Oval key={side} position={[side*.13,-.235,.57]} scale={[.155,.052,.045]} color={hair} rotation={[0,0,side*.18]}/>)}
    <Oval position={[0,.64,-.09]} scale={[.68,.36,.57]} color={hair}/>
    {Array.from({length:7},(_,i)=><Oval key={i} position={[-.51+i*.16,.70+Math.sin(i*.45)*.10,.18]} scale={[.18,.23,.37]} rotation={[-.25,0,-.48]} color={i%2?'#2b2322':hair}/>)}
    {[-1,1].map(side=><Oval key={side} position={[side*.56,.25,-.045]} scale={[.09,.40,.40]} color={hair}/>)}
    <Glasses/>
  </group>;
}
function Headphones() {
  return <group position={[0,1.56,.20]} rotation={[.18,0,0]}>
    <mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[.56,.075,12,48,Math.PI*1.6]}/><meshStandardMaterial color="#e6ded1" roughness={.45}/></mesh>
    {[-1,1].map(side=><group key={side} position={[side*.52,-.12,.20]} rotation={[.10,side*-.22,side*-.15]}>
      <RoundedBox args={[.23,.48,.37]} radius={.10} smoothness={4}><meshStandardMaterial color="#d8d0c2" roughness={.55}/></RoundedBox>
      <RoundedBox args={[.07,.36,.28]} position={[side*.12,0,0]} radius={.03}><meshStandardMaterial color="#f9f4e9" roughness={.35}/></RoundedBox>
    </group>)}
  </group>;
}
function Tile({position,color,label,reduced}) {
  return <Float speed={reduced?0:1.3} floatIntensity={reduced?0:.25} rotationIntensity={reduced?0:.12}><group position={position} rotation={[0,-.1,-.12]} scale={.72}>
    <RoundedBox args={[.84,.84,.23]} radius={.1} smoothness={3}><meshStandardMaterial color={color} roughness={.35}/></RoundedBox><Surface label={label}/>
  </group></Float>;
}
export default function Avatar({reduced,compact}) {
  const root=useRef();const head=useRef();const eyes=useRef();const hand=useRef();
  useFrame(({clock,pointer},delta)=>{
    if(reduced)return;
    const time=clock.elapsedTime;
    const ease=1-Math.exp(-delta*4);
    root.current.rotation.y=THREE.MathUtils.lerp(root.current.rotation.y,pointer.x*(compact?.08:.18),ease);
    root.current.position.y=Math.sin(time*1.5)*.025;
    head.current.rotation.y=THREE.MathUtils.lerp(head.current.rotation.y,pointer.x*.13,ease);
    head.current.rotation.x=THREE.MathUtils.lerp(head.current.rotation.x,-pointer.y*.06+Math.sin(time*.8)*.018,ease);
    head.current.rotation.z=Math.sin(time*.7)*.022;
    const blink=time%4.8;
    eyes.current.scale.y=blink<.16?.12:1;
    hand.current.rotation.z=-.3+Math.sin(time*2.1)*.10;
  });
  return <group ref={root} position={[0,0,0]}>
    <mesh position={[0,-.32,0]}><cylinderGeometry args={[1.55,1.65,.23,64]}/><meshStandardMaterial color="#f3c0c4" roughness={.4}/></mesh>
    <mesh position={[0,-.18,0]}><cylinderGeometry args={[1.5,1.54,.10,64]}/><meshStandardMaterial color="#fff2ed" roughness={.6}/></mesh>
    <Oval position={[0,.72,-.07]} scale={[.82,.88,.43]} color="#f3eee7"/>
    <Oval position={[0,1.67,0]} scale={[.22,.35,.22]} color={skin}/>
    {[-1,1].map(side=><group key={side}>
      <Oval position={[side*.64,1.09,-.02]} scale={[.30,.48,.33]} rotation={[0,0,side*.35]} color="#f3eee7"/>
      <Oval position={[side*.77,.53,.15]} scale={[.18,.43,.20]} rotation={[.25,0,side*-.2]} color={skin}/>
      <RoundedBox position={[side*.19,1.43,.34]} rotation={[0,0,side*-.48]} args={[.26,.34,.06]} radius={.03}><meshStandardMaterial color="#fffcf5"/></RoundedBox>
    </group>)}
    {Array.from({length:4},(_,i)=><Oval key={i} position={[0,1.14-i*.24,.365]} scale={[.028,.028,.02]} color="#4c4542"/>)}
    <group ref={hand} position={[.86,.34,.23]} rotation={[0,0,-.3]}>
      <Oval position={[.06,.40,.05]} scale={[.145,.40,.15]} rotation={[0,0,-.15]} color={skin}/>
      <Oval position={[.12,.82,.065]} scale={[.17,.22,.10]} color={skin}/>
      {Array.from({length:4},(_,i)=><Oval key={i} position={[-.005+i*.079,1.035+Math.sin(i*.9)*.035,.065]} scale={[.042,.16,.043]} color={skin} rotation={[0,0,-.1+i*.08]}/>)}
      <Oval position={[-.065,.83,.075]} scale={[.055,.14,.052]} rotation={[0,0,-.55]} color={skin}/>
      <mesh position={[.08,.60,.05]} rotation={[0,0,-.15]}><cylinderGeometry args={[.157,.157,.09,24]}/><meshStandardMaterial color="#a6aaaf" metalness={.8} roughness={.3}/></mesh>
    </group>
    <Oval position={[-.60,.19,.33]} scale={[.24,.12,.16]} color={skin}/>
    <Head head={head} eyes={eyes}/><Headphones/>
    <Tile position={[-1.48,2.48,-.2]} color="#398ed6" label="⚛" reduced={reduced}/>
    <Tile position={[1.55,2.90,-.3]} color="#318055" label="JS" reduced={reduced}/>
    {!compact&&<Tile position={[-1.7,.85,0]} color="#edc843" label="JS" reduced={reduced}/>}
  </group>;
}
