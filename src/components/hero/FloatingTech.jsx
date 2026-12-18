import {useMemo} from 'react';
import {Float} from '@react-three/drei';
import * as THREE from 'three';
import {Block} from './DeveloperDesk';

function Mark({kind}) {
  const texture=useMemo(()=>{
    const c=document.createElement('canvas');c.width=256;c.height=256;const p=c.getContext('2d');
    p.strokeStyle='#fff';p.fillStyle='#fff';p.lineWidth=8;
    if(kind==='react'){
      p.save();p.translate(128,128);for(let i=0;i<3;i++){p.save();p.rotate(i*Math.PI/3);p.beginPath();p.ellipse(0,0,92,33,0,0,Math.PI*2);p.stroke();p.restore()}p.beginPath();p.arc(0,0,13,0,7);p.fill();p.restore();
    }else if(kind==='node'){
      p.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3-Math.PI/2;const x=128+98*Math.cos(a),y=128+98*Math.sin(a);i?p.lineTo(x,y):p.moveTo(x,y)}p.closePath();p.stroke();p.font='bold 67px sans-serif';p.textAlign='center';p.fillText('JS',128,151);
    }else if(kind==='mongo'){
      p.beginPath();p.moveTo(128,24);p.bezierCurveTo(220,119,191,183,128,219);p.bezierCurveTo(58,174,47,120,128,24);p.fill();p.strokeStyle='#c4e1bd';p.lineWidth=5;p.beginPath();p.moveTo(128,66);p.lineTo(128,238);p.stroke();
    }else{p.font='bold 118px sans-serif';p.textAlign='center';p.fillText('JS',128,173)}
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
  },[kind]);
  return <mesh position={[0,0,.116]}><planeGeometry args={[.55,.55]}/><meshBasicMaterial map={texture} transparent toneMapped={false}/></mesh>;
}
export default function FloatingTech({reduced,compact,tech}) {
  const items=[['react',[-1.95,3.13,-.20],'#388fca'],['node',[1.93,3.39,-.45],'#3e875b'],['mongo',[2.19,1.94,.12],'#417258'],['js',[-2.22,1.95,.22],'#e7bd47']];
  return <group ref={tech}>{items.slice(0,compact?2:4).map(([kind,position,color],i)=><Float key={kind} speed={reduced?0:1.05+i*.15} floatIntensity={reduced?0:.18} rotationIntensity={reduced?0:.12}><group position={position} rotation={[.02,i%2?-.18:.13,i%2?.1:-.11]}><Block size={[.72,.72,.20]} color={color} radius={.10}/><Mark kind={kind}/></group></Float>)}</group>;
}
