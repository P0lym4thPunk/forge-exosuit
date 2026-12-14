import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Grid, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const C={ink:'#17201f',steel:'#697873',light:'#b8b7a7',orange:'#e27a36',mint:'#9be0c4',yellow:'#e4bd58',floor:'#323c38'};
function Mat({color,metalness=.45,roughness=.58,emissive,emissiveIntensity=0}){return <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} emissive={emissive||'#000000'} emissiveIntensity={emissiveIntensity}/>;}
function Block({p=[0,0,0],s=[1,1,1],c=C.steel,r=[0,0,0],metal=.45}){return <mesh position={p} scale={s} rotation={r} castShadow receiveShadow><boxGeometry/><Mat color={c} metalness={metal}/></mesh>}
function Cylinder({a,b,r=.05,c=C.steel}){const d=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));const ref=useRef();useEffect(()=>{if(ref.current){ref.current.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);ref.current.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());}},[]);return <mesh ref={ref} castShadow><cylinderGeometry args={[r,r,d.length(),10]}/><Mat color={c} metalness={.8} roughness={.3}/></mesh>}
function Joint({p,r=.14}){return <group position={p}><mesh castShadow><cylinderGeometry args={[r,r,.17,16]}/><Mat color={C.ink} metalness={.85} roughness={.27}/></mesh><mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[r*.76,.025,7,18]}/><Mat color={C.orange} metalness={.7}/></mesh></group>}
function Operator({onFoot=false,visible=true}){return <group position={[0,0,0]} visible={visible}><mesh position={[0,1.05,0]} castShadow><capsuleGeometry args={[.2,.55,4,8]}/><Mat color="#d0a47f" metalness={0} roughness={.9}/></mesh><mesh position={[0,1.52,0]} castShadow><sphereGeometry args={[.18,12,10]}/><Mat color="#d0a47f" metalness={0}/></mesh><Block p={[0,1.12,.13]} s={[.38,.42,.16]} c="#35443e"/><Cylinder a={[-.12,.85,0]} b={[-.17,.22,.03]} r={.065} c="#d0a47f"/><Cylinder a={[.12,.85,0]} b={[.17,.22,.03]} r={.065} c="#d0a47f"/><Block p={[-.17,.1,.08]} s={[.18,.13,.34]} c={C.ink}/><Block p={[.17,.1,.08]} s={[.18,.13,.34]} c={C.ink}/></group>}
function Suit({tool}){return <group><group position={[0,.25,-.08]} scale={[.9,1.35,.75]}><Operator visible/></group>
 <Block p={[0,2.55,-.12]} s={[1.08,1.05,.68]} c={C.ink}/><Block p={[0,2.62,.26]} s={[.72,.62,.16]} c={C.light}/><Block p={[0,2.7,.35]} s={[.34,.09,.035]} c={C.mint}/>
 <Block p={[0,1.78,-.08]} s={[1.28,.3,.64]} c="#46564f"/><Block p={[0,3.14,-.08]} s={[1.58,.25,.76]} c={C.steel}/>
 <Block p={[-.63,3.12,.1]} s={[.28,.33,.45]} c={C.orange}/><Block p={[.63,3.12,.1]} s={[.28,.33,.45]} c={C.orange}/>
 <Block p={[0,3.57,.04]} s={[.58,.43,.55]} c={C.ink}/><Block p={[0,3.56,.33]} s={[.4,.17,.07]} c="#182526"/><Block p={[0,3.56,.38]} s={[.28,.035,.02]} c={C.mint}/>
 {[-1,1].map((side)=><group key={side}>
  <Joint p={[side*.87,3.05,0]} r={.22}/><Block p={[side*1.02,2.72,0]} s={[.42,.64,.52]} c={C.steel}/><Block p={[side*1.02,2.7,.28]} s={[.25,.35,.07]} c={C.orange}/><Cylinder a={[side*.92,2.95,-.24]} b={[side*1.08,2.35,-.2]} r={.075} c={C.light}/><Joint p={[side*1.02,2.31,0]} r={.16}/><Block p={[side*1.02,1.95,0]} s={[.36,.68,.42]} c={C.ink}/><Block p={[side*1.02,1.94,.23]} s={[.24,.38,.08]} c={C.light}/><Cylinder a={[side*.86,2.18,-.18]} b={[side*.88,1.72,-.18]} r={.06} c={C.orange}/>
 </group>)}
 {[-1,1].map((side)=><group key={side}>
  <Joint p={[side*.43,1.67,0]} r={.2}/><Block p={[side*.45,1.28,0]} s={[.5,.72,.56]} c={C.steel}/><Block p={[side*.45,1.28,.3]} s={[.3,.42,.08]} c={C.orange}/><Joint p={[side*.45,.88,0]} r={.17}/><Block p={[side*.45,.48,0]} s={[.44,.76,.5]} c={C.ink}/><Block p={[side*.45,.48,.24]} s={[.26,.5,.07]} c={C.light}/><Cylinder a={[side*.29,.78,-.2]} b={[side*.29,.23,-.2]} r={.07} c={C.orange}/><Block p={[side*.45,.09,.16]} s={[.65,.2,.86]} c={C.ink}/>
 </group>)}
 <Block p={[0,2.3,-.53]} s={[.68,.72,.28]} c="#34413d"/><Block p={[0,2.3,-.7]} s={[.4,.45,.08]} c={C.orange}/>
 <group position={[1.02,1.55,.02]}>
 {tool==='grip'?<><Block p={[0,-.12,0]} s={[.28,.18,.28]} c={C.orange}/><Block p={[-.1,-.34,.06]} s={[.07,.35,.1]} c={C.light}/><Block p={[.1,-.34,.06]} s={[.07,.35,.1]} c={C.light}/></>:tool==='breaker'?<><Block p={[0,-.15,0]} s={[.38,.34,.4]} c={C.orange}/><Cylinder a={[0,-.25,.03]} b={[0,-.72,.03]} r={.09} c={C.light}/></>:<><Block p={[0,-.1,0]} s={[.36,.28,.36]} c={C.ink}/><mesh position={[0,-.42,.04]}><cylinderGeometry args={[.12,.035,.58,12]}/><Mat color={C.light}/></mesh></>}
 </group>
 </group>}
function Crate({position,color=C.yellow,onPick,carried=false}){const ref=useRef();return <group ref={ref} position={position} onClick={onPick}><Block p={[0,.34,0]} s={[.7,.68,.7]} c={color} metal={.12}/><Block p={[0,.35,.36]} s={[.58,.06,.025]} c="#39433d" metal={.25}/><Block p={[-.36,.35,0]} s={[.025,.62,.66]} c="#39433d" metal={.25}/><Block p={[.36,.35,0]} s={[.025,.62,.66]} c="#39433d" metal={.25}/><Block p={[0,.69,0]} s={[.74,.04,.74]} c="#28322e"/><mesh position={[0,.73,0]}><torusGeometry args={[.12,.018,6,16]}/><Mat color={C.orange} emissive={C.orange} emissiveIntensity={.3}/></mesh></group>}
function Environment({onPick,carried}){return <group>
 <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.13,0]} receiveShadow><planeGeometry args={[80,80]}/><Mat color={C.floor} metalness={.15} roughness={.95}/></mesh>
 <Grid position={[0,-.12,0]} args={[50,50]} cellSize={1} cellThickness={.4} cellColor="#62716a" sectionSize={5} sectionThickness={1} sectionColor="#a17b53" fadeDistance={32} infiniteGrid/>
 {/* gantry */}
 {[-6,6].map(x=><group key={x}><Block p={[x,2.8,-5]} s={[.28,5.6,.32]} c="#48544e"/><Block p={[x,5.55,-5]} s={[.5,.3,.5]} c={C.orange}/></group>)}<Block p={[0,5.5,-5]} s={[12,.32,.38]} c={C.ink}/><Block p={[0,5.28,-5]} s={[.18,.16,.7]} c={C.orange}/>
 {/* workshop bays */}
 {[-1,1].map(s=><group key={s}><Block p={[s*7,1.6,-1]} s={[.4,3.2,7]} c="#4b5851"/><Block p={[s*7,3.35,-1]} s={[.6,.2,7]} c={C.orange}/><Block p={[s*7,1.4,2.5]} s={[.55,2.8,.25]} c={C.ink}/></group>)}
 {/* workbench and stacked materials */}
 <Block p={[-4,.65,-1.5]} s={[2.6,.18,1.3]} c="#66746b"/>{[-1,1].map(x=><Block key={x} p={[-4+x*1.05,.3,-1.5]} s={[.16,.7,.16]} c={C.ink}/>)
 <Crate position={[3,.02,-3]} color="#b97a4c" onPick={onPick}/><Crate position={[4,.02,-3]} color="#9eaa9b" onPick={onPick}/>
 <Block p={[4,.3,2]} s={[1.8,.6,1.2]} c="#515f57"/><Block p={[4,.64,2]} s={[1.9,.1,1.3]} c={C.orange}/>
 {/* lights and floor markings */}
 {[-3,0,3].map(x=><group key={x}><Block p={[x,.012,4]} s={[.06,.015,2]} c={C.orange}/></group>)}
 </group>}
function Controls({player,carrying,onMessage,onExit}){const keys=useRef({});const playerRef=useRef(player);playerRef.current=player;const suitRef=useRef();const crateRef=useRef();const controls=useRef();const speed=useRef(0);
 const [tool,setTool]=useState('grip');const [onFoot,setOnFoot]=useState(false);const [held,setHeld]=useState(false);const [near,setNear]=useState(false);const [coords,setCoords]=useState([0,0]);
 useEffect(()=>{const down=e=>{if(['w','a','s','d','W','A','S','D','Shift',' ','e','E','x','X','1','2','3'].includes(e.key)){if(e.target?.tagName!=='INPUT')e.preventDefault();keys.current[e.key.toLowerCase()]=true;}};const up=e=>{keys.current[e.key.toLowerCase()]=false;};window.addEventListener('keydown',down);window.addEventListener('keyup',up);const blur=()=>keys.current={};window.addEventListener('blur',blur);return()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',blur)}},[]);
 const cratePositions=useMemo(()=>[[-4,0,-1.5],[3,0,-3],[4,0,-3]],[]);
 const action=()=>{if(held){setHeld(false);onMessage('LOAD RELEASED');return;}const p=playerRef.current;let best=Infinity;cratePositions.forEach(q=>{const d=Math.hypot(p.x-q[0],p.z-q[2]);best=Math.min(best,d)});if(best<3.4){setHeld(true);onMessage('LOAD SECURED · 12 KG CONCEPT PAYLOAD');}else onMessage('MOVE CLOSER TO A LOAD');};
 useFrame((state,dt)=>{const k=keys.current;let x=(k.d?1:0)-(k.a?1:0),z=(k.s?1:0)-(k.w?1:0);const moving=x||z;const boost=k.shift?2.7:1;const pace=(onFoot?2.6:4.8)*boost;
 if(moving){const l=Math.hypot(x,z);x/=l;z/=l;playerRef.current.x+=x*pace*dt;playerRef.current.z+=z*pace*dt;playerRef.current.x=THREE.MathUtils.clamp(playerRef.current.x,-5.4,5.4);playerRef.current.z=THREE.MathUtils.clamp(playerRef.current.z,-4.4,5.5);if(suitRef.current)suitRef.current.rotation.y=Math.atan2(x,z);}
 if(suitRef.current){suitRef.current.position.x=playerRef.current.x;suitRef.current.position.z=playerRef.current.z;}
 const cp=cratePositions.map(q=>Math.hypot(playerRef.current.x-q[0],playerRef.current.z-q[2]));setNear(cp.some(d=>d<3.4));
 if(held&&crateRef.current){crateRef.current.position.set(playerRef.current.x+Math.sin(suitRef.current?.rotation.y||0)*.9,.95,playerRef.current.z+.85);}
 if(controls.current){const target=new THREE.Vector3(playerRef.current.x,1.65,playerRef.current.z);const delta=target.sub(controls.current.target);controls.current.target.add(delta.multiplyScalar(1-Math.exp(-dt*4)));state.camera.position.add(delta);}
 if(k.e){k.e=false;action();}if(k.x){k.x=false;setOnFoot(v=>!v);onExit(!onFoot);onMessage(onFoot?'EXOSUIT LINK RESTORED':'OPERATOR EGRESS · SUIT PARKED');}if(k['1']){k['1']=false;setTool('grip');onMessage('MANIPULATOR ATTACHED');}if(k['2']){k['2']=false;setTool('breaker');onMessage('BREAKER MODULE ATTACHED');}if(k['3']){k['3']=false;setTool('drill');onMessage('CORE DRILL ATTACHED');}
 if(suitRef.current){suitRef.current.visible=!onFoot;}
 if(crateRef.current&&!held)crateRef.current.position.set(3,.02,-3);
 setCoords([playerRef.current.x,playerRef.current.z]);
 });
 const [picked,setPicked]=useState(false);
 return <><group ref={suitRef}><Suit tool={tool}/></group><Operator onFoot={onFoot}/><Environment onPick={()=>{setHeld(true);onMessage('LOAD SECURED');}}/><group ref={crateRef} position={[3,.02,-3]} visible={held}><Block p={[0,.34,0]} s={[.7,.68,.7]} c={C.yellow}/><Block p={[0,.69,0]} s={[.74,.04,.74]} c={C.ink}/></group><PerspectiveCamera makeDefault position={[8,5,10]} fov={48}/><OrbitControls ref={controls} target={[0,1.6,0]} enableDamping dampingFactor={.09} minDistance={5} maxDistance={16} maxPolarAngle={Math.PI/2.05}/><EnvironmentLights/><ContactShadows position={[0,-.12,0]} opacity={.35} scale={18} blur={2.8} far={6}/></>
}
function EnvironmentLights(){return <><ambientLight intensity={.75}/><hemisphereLight args={['#dce7df','#202a27',1.1]}/><directionalLight position={[4,10,6]} intensity={2.2} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/><pointLight position={[0,4,-4]} intensity={18} color="#e9a35f" distance={15}/></>}
export default function ForgeScene({onMessage,onExit,onTool}){const player=useRef({x:0,z:0});const [,refresh]=useState(0);return <Canvas shadows dpr={[1,1.35]} gl={{antialias:false,powerPreference:'low-power',alpha:false}} camera={{position:[8,5,10],fov:48}}><color attach="background" args={['#202a27']}/><fog attach="fog" args={['#202a27',18,34]}/><EnvironmentLights/><SceneDriver player={player} onMessage={onMessage} onExit={onExit} onTool={onTool}/></Canvas>}
function SceneDriver({player,onMessage,onExit,onTool}){const keys=useRef({});const suit=useRef();const operatorRef=useRef();const carriedRef=useRef();const orbit=useRef();const [tool,setTool]=useState('grip'),[onFoot,setOnFoot]=useState(false),[held,setHeld]=useState(false),[crate,setCrate]=useState(0);const [near,setNear]=useState(false);const pos=useRef({x:0,z:0});const [pulse,setPulse]=useState(0);
 useEffect(()=>{const kd=e=>{const k=e.key.toLowerCase();if(['w','a','s','d','shift','e','x','1','2','3'].includes(k)){if(e.target?.tagName!=='INPUT')e.preventDefault();keys.current[k]=true;}};const ku=e=>{keys.current[e.key.toLowerCase()]=false};const clear=()=>keys.current={};window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);window.addEventListener('blur',clear);return()=>{window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku);window.removeEventListener('blur',clear)}},[]);
 const loads=[[-4,-1.5],[3,-3],[4,-3]];
 useFrame((state,dt)=>{const k=keys.current;let x=(k.d?1:0)-(k.a?1:0),z=(k.s?1:0)-(k.w?1:0);if(x||z){const len=Math.hypot(x,z);x/=len;z/=len;const v=(onFoot?2.6:5.1)*(k.shift?1.8:1);pos.current.x=THREE.MathUtils.clamp(pos.current.x+x*v*dt,-5.2,5.2);pos.current.z=THREE.MathUtils.clamp(pos.current.z+z*v*dt,-4.5,5.5);if(suit.current)suit.current.rotation.y=Math.atan2(x,z);}
 if(suit.current){suit.current.position.x=pos.current.x;suit.current.position.z=pos.current.z;suit.current.visible=!onFoot;}if(operatorRef.current){operatorRef.current.position.x=pos.current.x;operatorRef.current.position.z=pos.current.z;}if(held&&carriedRef.current){carriedRef.current.position.set(pos.current.x+.8,.95,pos.current.z+.8);}
 if(orbit.current){const target=new THREE.Vector3(pos.current.x,1.6,pos.current.z);const delta=target.sub(orbit.current.target);orbit.current.target.add(delta.multiplyScalar(1-Math.exp(-dt*4)));state.camera.position.add(delta);}
 const d=loads.map(q=>Math.hypot(pos.current.x-q[0],pos.current.z-q[1]));setNear(d.some(v=>v<3.4));
 if(k.e){k.e=false;if(held){setHeld(false);onMessage('LOAD RELEASED');}else{const idx=d.indexOf(Math.min(...d));if(d[idx]<3.4){setCrate(idx);setHeld(true);onMessage('LOAD SECURED · READY TO CARRY');}else onMessage('MOVE CLOSER TO A LOAD');}}
 if(k.x){k.x=false;setOnFoot(v=>!v);onExit(!onFoot);onMessage(onFoot?'EXOSUIT LINK RESTORED':'OPERATOR EGRESS · SUIT PARKED');}
 if(k['1']){k['1']=false;setTool('grip');onTool?.('MANIPULATOR');onMessage('MANIPULATOR MODULE');}if(k['2']){k['2']=false;setTool('breaker');onTool?.('HYDRAULIC BREAKER');onMessage('BREAKER MODULE');}if(k['3']){k['3']=false;setTool('drill');onTool?.('CORE DRILL');onMessage('CORE DRILL MODULE');}
 });
 return <><group ref={suit}><Suit tool={tool}/></group>{onFoot&&<group ref={operatorRef}><Operator onFoot/></group>}<Environment onPick={()=>{if(!held){setHeld(true);setCrate(1);onMessage('LOAD SECURED');}}}/>{loads.map((p,i)=><group key={i} position={held&&crate===i?[pos.current.x+.8,.95,pos.current.z+.8]:[p[0],0,p[1]]} onClick={()=>{if(!held){setCrate(i);setHeld(true);onMessage('LOAD SECURED · READY TO CARRY');}}} visible={!held||crate!==i}><Crate position={[0,0,0]} color={i===0?C.yellow:i===1?'#b97a4c':'#9eaa9b'}/></group>)}{held&&<group ref={carriedRef} position={[pos.current.x+.8,.95,pos.current.z+.8]}><Crate position={[0,0,0]} color={C.yellow}/></group>}<PerspectiveCamera makeDefault position={[8,5,10]} fov={48}/><OrbitControls ref={orbit} target={[0,1.6,0]} enableDamping dampingFactor={.09} minDistance={5} maxDistance={16} maxPolarAngle={Math.PI/2.05}/><EnvironmentLights/><ContactShadows position={[0,-.12,0]} opacity={.35} scale={18} blur={2.8} far={6}/></>
}
