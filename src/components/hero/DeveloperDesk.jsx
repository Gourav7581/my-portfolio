import {useMemo,useEffect} from 'react';
import {Panel} from '../worlds/Primitives';
import {RoundedBox} from '@react-three/drei';
import * as THREE from 'three';

export function Block({size,position,rotation,color='#f9f6f1',radius=.045,metalness=.1}) {
  return <RoundedBox args={size} position={position} rotation={rotation} radius={radius} smoothness={3}><meshStandardMaterial color={color} roughness={.4} metalness={metalness}/></RoundedBox>;
}
function CodeDisplay() {
  const texture=useMemo(()=>{
    const c=document.createElement('canvas');c.width=512;c.height=320;
    const p=c.getContext('2d');p.fillStyle='#182434';p.fillRect(0,0,512,320);
    p.fillStyle='#2b394d';p.fillRect(0,0,512,27);
    ['#f77d87','#eed291','#95c6b0'].forEach((color,i)=>{p.fillStyle=color;p.beginPath();p.arc(15+i*15,14,4,0,7);p.fill()});
    p.fillStyle='#e4eaf0';p.font='bold 24px sans-serif';p.fillText('GOURAV / DEVELOPER',24,74);
    const lines=[['const ideas = build({','#dd9ebc'],["  web: 'React',",'#94cbb6'],["  mobile: 'React Native',",'#94cbb6'],["  backend: 'Node.js'",'#94cbb6'],['});','#dd9ebc'],['// Code. Create. Explore.','#8c9bab']];
    p.font='18px monospace';lines.forEach(([t,color],i)=>{p.fillStyle=color;p.fillText(t,24,116+i*28)});
    const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;return tex;
  },[]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  return <mesh position={[0,0,.05]}><planeGeometry args={[1.46,.90]}/><meshBasicMaterial map={texture} toneMapped={false}/></mesh>;
}
export function Laptop({laptop}) {
  return <group ref={laptop} position={[.91,.67,1.12]} rotation={[0,-.32,0]}>
    <Block size={[1.8,.075,1.1]} color="#bec4ca" metalness={.65}/>
    <Block size={[1.55,.013,.54]} position={[0,.045,-.13]} color="#414957"/>
    {Array.from({length:4},(_,row)=><group key={row}>{Array.from({length:10},(_,col)=><mesh key={col} position={[-.68+col*.15,.06,-.32+row*.12]}><boxGeometry args={[.10,.016,.075]}/><meshStandardMaterial color="#818b98"/></mesh>)}</group>)}
    <Block size={[.56,.008,.23]} position={[0,.046,.33]} color="#a2aab5"/>
    <group position={[0,.55,-.46]} rotation={[-.14,0,0]}><Block size={[1.64,1.08,.08]} color="#333a46" metalness={.45}/><CodeDisplay/></group>
  </group>;
}
export default function DeveloperDesk({laptop,compact,desk}) {
  return <group ref={desk}>
    <Block size={[5.05,.19,2.10]} position={[0,.52,.58]} color="#f9ede5" radius={.085}/>
    <Block size={[4.94,.06,2.02]} position={[0,.40,.58]} color="#edafb5"/>
    <Block size={[4.2,.25,1.65]} position={[0,.14,.46]} color="#f4cdd0" radius={.10}/>
    <Laptop laptop={laptop}/>
    <group position={[-1.37,.9,1.10]}>
      <mesh><cylinderGeometry args={[.22,.19,.49,24]}/><meshStandardMaterial color="#e63946" roughness={.27}/></mesh>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,.248,0]}><circleGeometry args={[.18,24]}/><meshStandardMaterial color="#433026"/></mesh>
      <mesh position={[-.24,.03,0]}><torusGeometry args={[.15,.047,10,24]}/><meshStandardMaterial color="#e63946"/></mesh>
    </group>
    <group position={[-.52,.66,1.10]} rotation={[0,.18,0]}>
      <Block size={[.82,.085,.62]} color="#e25b67"/>
      <Block size={[.78,.05,.59]} position={[0,.052,0]} color="#fffdf3"/>
      <mesh position={[.20,.12,.05]} rotation={[Math.PI/2,0,-.4]}><cylinderGeometry args={[.018,.018,.62,8]}/><meshStandardMaterial color="#354253"/></mesh>
    </group>
    <group position={[2,.87,.51]}>
      <mesh><cylinderGeometry args={[.23,.17,.47,24]}/><meshStandardMaterial color="#faf8ed"/></mesh>
      {Array.from({length:compact?5:7},(_,i)=><mesh key={i} position={[Math.sin(i*1.2)*.15,.40+Math.abs(Math.cos(i))*.1,Math.cos(i*1.2)*.14]} rotation={[Math.sin(i)*.65,0,Math.cos(i)*.6]} scale={[.10,.36,.045]}><sphereGeometry args={[1,12,10]}/><meshStandardMaterial color={i%2?'#557f5c':'#7c9c68'}/></mesh>)}
    </group>
    <group position={[-1.85,.69,.15]} rotation={[0,.1,0]}>{['#384f5a','#496857','#e7cbb1','#be6672'].map((color,i)=><group key={color} position={[0,i*.14,0]}><Block size={[.80,.13,.65]} color={color}/><Block size={[.74,.07,.59]} position={[.02,0,.03]} color="#eee8d9"/><Panel title={['React','Node.js','MongoDB','JavaScript'][i]} width={.65} height={.105} position={[0,0,.332]} dark/></group>)}</group>
  </group>;
}
