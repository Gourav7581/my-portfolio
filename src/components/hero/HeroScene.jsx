import {Suspense,useEffect,useRef} from 'react';
import {Canvas,useFrame} from '@react-three/fiber';
import {ContactShadows,PerspectiveCamera,useTexture} from '@react-three/drei';
import * as THREE from 'three';
import DeveloperDesk,{Block} from './DeveloperDesk';

function PhotoLayer({avatar,onReady}) {
  const texture=useTexture('/gourav-cutout.png');
  useEffect(()=>{texture.colorSpace=THREE.SRGBColorSpace;onReady()},[texture,onReady]);
  return <group ref={avatar} position={[-.12,2.21,-.03]}>
    <mesh><planeGeometry args={[3.66,3.25]}/><meshBasicMaterial map={texture} transparent alphaTest={.025} side={THREE.DoubleSide} toneMapped={false}/></mesh>
  </group>;
}
function World({reduced,compact,pointer,progress,onReady}) {
  const desk=useRef();const root=useRef();const avatar=useRef();const laptop=useRef();const orbit=useRef();const camera=useRef();
  useFrame(({clock},delta)=>{
    if(!camera.current)return;
    const t=reduced?1:1-Math.exp(-Math.min(delta,.05)*3.5);
    const scroll=reduced?0:Math.min(progress.get(),1);
    const px=reduced?0:pointer.current.x;const py=reduced?0:pointer.current.y;
    const time=clock.elapsedTime;
    root.current.rotation.y=THREE.MathUtils.lerp(root.current.rotation.y,px*.075+scroll*.035,t);
    root.current.rotation.x=THREE.MathUtils.lerp(root.current.rotation.x,-py*.035,t);
    root.current.position.y=THREE.MathUtils.lerp(root.current.position.y,scroll*.12,t);
    if(avatar.current){
      avatar.current.position.x=THREE.MathUtils.lerp(avatar.current.position.x,-.12+px*.045,t);
      avatar.current.position.y=2.21+(reduced?0:Math.sin(time*1.3)*.012)+scroll*.045;
      avatar.current.position.z=THREE.MathUtils.lerp(avatar.current.position.z,-.03+scroll*.20,t);
      avatar.current.rotation.z=reduced?0:Math.sin(time*.55)*.0025;
      avatar.current.scale.y=reduced?1:1+Math.sin(time*1.3)*.002;
    }
    if(laptop.current){laptop.current.position.x=THREE.MathUtils.lerp(laptop.current.position.x,.91+scroll*.15+px*.085,t);laptop.current.position.z=THREE.MathUtils.lerp(laptop.current.position.z,1.12+scroll*.21,t);laptop.current.rotation.y=THREE.MathUtils.lerp(laptop.current.rotation.y,-.32+px*.075,t);}
    desk.current.position.lerp(new THREE.Vector3(px*.065,py*.025,scroll*.05),t);
    orbit.current.position.x=px*.02;orbit.current.position.y=2.12+py*.018;orbit.current.rotation.z=scroll*.10+(reduced?0:Math.sin(time*.25)*.025);
    camera.current.position.x=THREE.MathUtils.lerp(camera.current.position.x,.18+px*(compact?.08:.16),t);
    camera.current.position.y=THREE.MathUtils.lerp(camera.current.position.y,2.70+py*.08,t);
    camera.current.position.z=THREE.MathUtils.lerp(camera.current.position.z,9.45-scroll*.38,t);
    camera.current.lookAt(0,1.94,0);
  });
  return <>
    <PerspectiveCamera ref={camera} makeDefault position={[.18,2.70,9.45]} fov={36} onUpdate={c=>c.lookAt(0,1.94,0)}/>
    <ambientLight intensity={1.55}/><directionalLight position={[-3,7,5]} intensity={2.5}/><pointLight position={[1,3,-2]} color="#ff8394" intensity={7}/>
    <group ref={root}>
      <group ref={orbit} position={[0,2.12,-.80]} rotation={[.05,.15,-.15]}>
        <mesh scale={[1,1.06,1]}><torusGeometry args={[1.90,.025,10,compact?48:80]}/><meshStandardMaterial color="#edb2b9" roughness={.6}/></mesh>
      </group>
      <group position={[-.35,1.94,-.42]} rotation={[0,-.04,0]}><Block size={[1.7,2.22,.28]} color="#dc5969" radius={.14}/><Block size={[1.35,.2,1.0]} position={[0,-.95,.2]} color="#be4458"/></group>
      <PhotoLayer avatar={avatar} onReady={onReady}/>
      <DeveloperDesk laptop={laptop} compact={compact} desk={desk}/>
    </group>
    <ContactShadows position={[0,-.025,.35]} opacity={.22} scale={9} blur={2.8} far={5} resolution={compact?128:256} frames={1}/>
  </>;
}
export default function HeroScene(props) {
  return <Canvas dpr={props.compact?1:[1,1.5]} frameloop={props.reduced||!props.active?'demand':'always'} gl={{alpha:true,antialias:true,powerPreference:'low-power'}}><Suspense fallback={null}><World {...props}/></Suspense></Canvas>;
}

