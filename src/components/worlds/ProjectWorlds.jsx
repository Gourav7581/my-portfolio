import {useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import {Block,Ball,Panel,Cable,Packet,Lift,coral,navy} from './Primitives';
export function ShopWorld({reduced}) {
 return <group rotation={[0,-.15,0]}>{[-1,1].map((side,i)=><Lift key={side} reduced={reduced} phase={i*2} amount={.045}><group position={[side*1.2,.2,-.1]} rotation={[0,side*-.15,side*-.08]}><Block size={[1.2,1.65,.12]}><Panel title={i?'COLLECTION':'SHOPNEST'} lines={['Everyday essentials','','Explore collection']} width={1.08} height={1.5} font={46}/></Block></group></Lift>)}<group position={[0,-.4,.65]}><Block size={[1.2,1.25,.55]} color={coral}/><mesh position={[0,.72,0]}><torusGeometry args={[.3,.045,8,24,Math.PI]}/><meshStandardMaterial color={navy}/></mesh><Panel title="SHOP" width={.9} height={.4} position={[0,0,.29]}/></group></group>;
}
export function ServiceWorld({reduced}) {
 const nodes=[[-1.6,.8,'CLIENT'],[1.6,.8,'SERVICE'],[0,-1.15,'DATABASE']];
 return <group><Block size={[1.15,.75,.35]} color={coral}><Panel title="API" width={1} height={.5} position={[0,0,.19]}/></Block>{nodes.map(([x,y,title],i)=>{const points=[[0,0,0],[x*.5,y*.5,.25],[x,y,0]];return <group key={title}><Cable points={points}/><Packet points={points} reduced={reduced} offset={i/3}/><Lift reduced={reduced} amount={.03} phase={i}><group position={[x,y,0]}><Block size={[1.2,.65,.22]} color="#e4ebe7"><Panel title={title} width={1.08} height={.48}/></Block></group></Lift></group>})}</group>;
}
export function TicketWorld({reduced}) {
 const ticket=useRef();useFrame(({clock})=>{const t=reduced?1:(Math.sin(clock.elapsedTime*.45)+1);ticket.current.position.x=(t-1)*1.48;ticket.current.position.y=-.55+Math.sin(t*Math.PI)*.1});
 return <group>{['OPEN','IN PROGRESS','CLOSED'].map((title,i)=><group key={title} position={[(i-1)*1.5,.15,0]}><Block size={[1.35,1.95,.15]} color={i===2?'#e1ece4':'#eee7e5'}><Panel title={title} lines={['________','________','________']} width={1.23} height={1.8} font={44}/></Block></group>)}<group ref={ticket} position={[0,-.55,.3]}><Block size={[1.14,.54,.14]} color={coral}><Panel title="TICKET" width={1.02} height={.4}/></Block></group></group>;
}
export function TravelWorld({reduced}){
 const route=[[-1.65,-.30,.7],[-.9,-.28,-.2],[.0,-.28,.25],[1.5,-.28,-.55]];
 return <group rotation={[.37,-.25,0]}>
  <Block size={[4.4,.16,2.8]} position={[0,-.49,0]} color="#c6d9ca"/>
  {[-1,0,1].map(x=><Block key={x} size={[.055,.01,2.7]} position={[x,-.395,0]} color="#fff8e9"/>)}
  {[-.7,.4].map(z=><Block key={z} size={[4.3,.01,.065]} position={[0,-.395,z]} color="#fff8e9"/>)}
  <Cable points={route} color={coral} radius={.027}/><Packet points={route} reduced={reduced} speed={.17}/>
  {[[-1.65,.7],[0,.25],[1.5,-.55]].map(([x,z],i)=><Lift key={x} reduced={reduced} amount={.035} phase={i}><group position={[x,-.03,z]}><mesh rotation={[0,0,Math.PI]}><coneGeometry args={[.13,.35,16]}/><meshStandardMaterial color={coral}/></mesh><Ball position={[0,.21,0]} size={.19}/><Ball position={[0,.22,.17]} size={.06} color="#fff"/></group></Lift>)}
  <Lift reduced={reduced} amount={.04}><group position={[-.60,.65,-.65]} rotation={[-.23,0,0]}><Block size={[2.08,1.18,.12]} color="#fffaf5"><Panel title="ExplorePlace" lines={['Discover your next place','City search > Nearby','Attractions / Cafes / Stays']} width={1.94} height={1.04} font={33}/></Block></group></Lift>
  <group position={[1.25,.42,.65]}><Block size={[1.25,.60,.1]}><Panel title="NEARBY" lines={['Find your next stop']} width={1.13} height={.49} font={39}/></Block></group>
 </group>;
}
export function MusicWorld({reduced,compact,spotify=false}){
 const headset=useRef(),bars=useRef();
 useFrame(({clock})=>{headset.current.rotation.y=reduced?-.18:Math.sin(clock.elapsedTime*.35)*.12-.18;bars.current.children.forEach((b,i)=>b.scale.y=reduced?.5:.25+Math.abs(Math.sin(clock.elapsedTime*2+i*.65))*.8)});
 return <group>
  <group ref={headset} position={[-.83,.20,0]}><mesh><torusGeometry args={[.79,.105,12,40,Math.PI]}/><meshStandardMaterial color={navy} roughness={.35}/></mesh>{[-1,1].map(side=><group key={side} position={[side*.77,-.24,0]}><Block size={[.32,.73,.46]} color={navy}/><Block size={[.13,.56,.37]} position={[-side*.13,0,.02]} color="#e3798b"/></group>)}</group>
  <Lift reduced={reduced} amount={.045}><group position={[.90,.36,-.06]} rotation={[0,-.13,-.08]}><Block size={[1.34,1.45,.15]} color="#e8b1b6"><Panel title={spotify?'PB SPOTIFY':'GOURAV'} lines={[spotify?'YOUR LIBRARY':'MUSIC STUDIO','','Your next soundtrack']} width={1.20} height={1.30} dark font={39}/></Block></group></Lift>
  <Block size={[3.55,.50,.14]} position={[0,-1.02,.25]} color="#fff6f3"><Panel title="PLAY  /  YOUR LIBRARY  /  PLAYLISTS" width={3.35} height={.36} font={30}/></Block>
  <group ref={bars} position={[-.48,-.62,.38]}>{Array.from({length:compact?12:20},(_,i)=><mesh key={i} position={[i*.10,0,0]}><boxGeometry args={[.047,.55,.05]}/><meshStandardMaterial color={i%3?coral:'#efb1bc'}/></mesh>)}</group>
 </group>;
}
export function CareersWorld({reduced}){
 const document=useRef();useFrame(({clock})=>{document.current.position.x=reduced?1.30:1.30-Math.sin(clock.elapsedTime*.65)*.10;document.current.position.z=reduced?.30:.30+Math.sin(clock.elapsedTime*.65)*.10});
 return <group rotation={[0,-.12,0]}>
  <Block size={[3.25,2.08,.17]} position={[-.25,.15,-.25]} color="#e0d8cf"><Panel title="NILE / CAREERS" lines={['Find your next chapter','','01  Discover opportunities','02  Send application','03  Upload resume']} width={3.05} height={1.88} font={35}/></Block>
  {[0,1].map(i=><Lift key={i} reduced={reduced} phase={i*2} amount={.045}><group position={[-1.07,.11-i*.54,.02]}><Block size={[1.90,.41,.1]}><Panel title={i?'Application submitted':'Explore vacancies'} width={1.76} height={.29} font={46}/></Block></group></Lift>)}
  <group ref={document} position={[1.30,-.23,.30]} rotation={[0,-.15,-.09]}><Block size={[1.03,1.40,.10]}><Panel title="RESUME" lines={['Profile','Experience','Skills','________','________']} width={.89} height={1.25} font={53}/></Block></group>
  <Cable points={[[-1,-1.05,.12],[0,-1.22,.2],[1.1,-1.0,.3]]}/><Packet points={[[-1,-1.05,.12],[0,-1.22,.2],[1.1,-1.0,.3]]} reduced={reduced}/>
  <group position={[-1.54,-1.10,.24]}><Block size={[.48,.34,.20]} color="#c9878e"/><mesh position={[0,.22,0]}><torusGeometry args={[.10,.025,8,20,Math.PI]}/><meshStandardMaterial color={navy}/></mesh></group>
 </group>;
}
