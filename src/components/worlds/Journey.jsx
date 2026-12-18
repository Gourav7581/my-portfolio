import {useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import {Block,Ball,Panel,Cable,Packet,Lift,coral,navy} from './Primitives';
export function CareerPath({reduced,selected=0,progress}){
 const group=useRef();const path=[[-2.25,-.35,.1],[-1.1,.35,-.3],[.75,-.2,.15],[2.2,.45,-.2]];
 useFrame(()=>{group.current.position.x=reduced?0:-progress.current*.12;group.current.rotation.y=reduced?0:(progress.current-.5)*.07});
 return <group ref={group}><Cable points={path} radius={.032}/><Packet points={path} reduced={reduced} speed={.12}/>{[['2024','Keen Infotect',-1.55,.10],['2025','Nile Hospitalities',.45,0],['PRESENT','Building forward',2.05,.42]].map(([year,name,x,y],i)=><group key={year} position={[x,y,0]}><Ball size={selected===i?.16:.11} color={selected===i?coral:'#e9a9b1'} glow/><Panel title={year} width={.85} height={.36} position={[0,.48,.08]} font={70}/>{i<2&&<group position={[0,-.62,selected===i?.18:0]}><Block size={[1.62,.53,.13]}><Panel title={name} width={1.52} height={.43} font={36}/></Block></group>}</group>)}</group>;
}
export function KnowledgeStack({reduced,selected='MCA'}){
 const cap=useRef();useFrame(({clock})=>{cap.current.rotation.y=reduced?.15:.15+Math.sin(clock.elapsedTime*.25)*.15});
 return <group rotation={[.13,-.3,-.03]}>
  {['BCA','MCA'].map((degree,i)=><Lift key={degree} reduced={reduced} phase={i} amount={.04}><group position={[0,-.7+i*.58,selected===degree?.20:0]} rotation={[0,i?.09:-.09,0]}><Block size={[2.35,.30,1.30]} color={i?'#dc6475':'#edb6b9'}/><Block size={[2.2,.20,1.22]} color="#fff8e9"/><Panel title={degree} width={.85} height={.25} position={[0,0,.66]} font={72}/></group></Lift>)}
  <group ref={cap} position={[0,.7,0]}><mesh><cylinderGeometry args={[.48,.45,.45,24]}/><meshStandardMaterial color={navy}/></mesh><Block size={[1.64,.10,1.64]} position={[0,.25,0]} color={navy}/><Cable points={[[0,.33,0],[.65,.32,.65],[.70,-.3,.72]]} color="#d8ad64" radius={.023}/></group>
  <Lift reduced={reduced} phase={2} amount={.04}><group position={[1.20,-.22,.48]} rotation={[0,-.17,-.10]}><Block size={[.85,1.10,.08]}><Panel title="LEARNING" lines={['BCA > MCA','Code. Build.','Explore.']} width={.77} height={1.02} font={53}/></Block></group></Lift>
  <group position={[-1.28,.06,.56]} rotation={[0,.20,.08]}><Block size={[.86,.045,.56]} position={[0,-.23,.14]} color="#9ca6b4"/><Block size={[.84,.56,.065]} color="#344154"><Panel title="</>" width={.75} height={.46} dark font={120}/></Block></group>
 </group>;
}
export function TerminalWorld({text,reduced}){
 const cursor=useRef();useFrame(({clock})=>{cursor.current.visible=reduced||Math.sin(clock.elapsedTime*3)>-.1});
 return <group rotation={[0,-.09,-.025]}>
  <Block size={[4.45,2.9,.22]} color="#384354"/>
  <Panel title="gourav@portfolio: ~" lines={text.split('\n')} width={4.22} height={2.66} dark font={20} position={[0,0,.125]}/>
  <group ref={cursor} position={[-1.81,-1.13,.15]}><Block size={[.07,.10,.01]} color={coral}/></group>
  {[-1.88,-1.71,-1.54].map((x,i)=><Ball key={x} position={[x,1.25,.15]} size={.035} color={['#ed7280','#e6c582','#91b5a0'][i]}/>)}
 </group>;
}
