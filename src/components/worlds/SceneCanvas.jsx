import {useRef} from 'react';
import {Canvas,useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import {CodeUniverse,TechnologyNetwork} from './Networks';
import {CareerPath,KnowledgeStack,TerminalWorld} from './Journey';
import {TravelWorld,MusicWorld,CareersWorld,ShopWorld,ServiceWorld,TicketWorld} from './ProjectWorlds';
function World({kind,reduced,active,pointer,progress,...props}){
 const group=useRef();
 useFrame(({camera,size},delta)=>{const t=reduced?1:1-Math.exp(-Math.min(delta,.06)*4);const scroll=reduced?0:progress.current;
  group.current.rotation.y=THREE.MathUtils.lerp(group.current.rotation.y,reduced?0:pointer.current.x*.09,t);
  group.current.rotation.x=THREE.MathUtils.lerp(group.current.rotation.x,reduced?0:-pointer.current.y*.045,t);
  group.current.position.y=THREE.MathUtils.lerp(group.current.position.y,scroll*.045,t);
  const aspect=size.width/size.height;const h=kind==='experience'?2.3:4.2;const w=kind==='experience'?6.4:5.25;const fit=Math.max(h/(2*Math.tan(19*Math.PI/180)),w/(2*Math.tan(19*Math.PI/180)*aspect));camera.position.z=reduced?fit:THREE.MathUtils.lerp(camera.position.z,fit-scroll*.10,t);
 });
 const shared={...props,reduced,progress};
 return <><ambientLight intensity={1.8}/><directionalLight position={[-3,6,5]} intensity={2.2}/><pointLight position={[3,2,-2]} color="#ff9ba8" intensity={5}/><group ref={group}>
 {kind==='about'?<CodeUniverse {...shared}/>:kind==='skills'?<TechnologyNetwork {...shared}/>:kind==='experience'?<CareerPath {...shared}/>:kind==='education'?<KnowledgeStack {...shared}/>:kind==='contact'?<TerminalWorld {...shared}/>:kind==='travel'?<TravelWorld {...shared}/>:kind==='music'||kind==='spotify'?<MusicWorld {...shared} spotify={kind==='spotify'}/>:kind==='shop'?<ShopWorld {...shared}/>:kind==='code'?<ServiceWorld {...shared}/>:kind==='tickets'?<TicketWorld {...shared}/>:<CareersWorld {...shared}/>}
 </group></>;
}
export default function SceneCanvas(props){return <Canvas dpr={props.compact?1:[1,1.35]} camera={{position:[0,0,7.3],fov:38}} gl={{alpha:true,antialias:true,powerPreference:'low-power'}} frameloop={props.reduced||!props.active?'demand':'always'}><World {...props}/></Canvas>}
