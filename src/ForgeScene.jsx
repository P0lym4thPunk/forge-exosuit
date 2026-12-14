import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Grid, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const C = { steel:'#596363', dark:'#20292a', edge:'#89918a', safety:'#d77a36', glow:'#9bd4c2', frame:'#394844', operator:'#b58d70' };

function Box({ position=[0,0,0], scale=[1,1,1], color=C.steel, rotation=[0,0,0] }) {
  return <mesh position={position} scale={scale} rotation={rotation} castShadow receiveShadow><boxGeometry/><meshStandardMaterial color={color} roughness={0.68} metalness={0.42}/></mesh>;
}
function Joint({ position, radius={.15} }) {
  return <group position={position}><mesh castShadow><sphereGeometry args={[radius,16,12]}/><meshStandardMaterial color={C.dark} metalness={.78} roughness={.3}/></mesh><mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[radius*.72,.035,8,18]}/><meshStandardMaterial color={C.safety} metalness={.65}/></mesh></group>;
}
function Rod({ a,b,radius={.04},color='#aab2a9' }) {
  const d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a));
  const ref = useRef();
  useEffect(()=>{ if(ref.current){ref.current.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);ref.current.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());}},[]);
  return <mesh ref={ref} castShadow><cylinderGeometry args={[radius,radius,d.length(),10]}/><meshStandardMaterial color={color} metalness={.82} roughness={.28}/></mesh>;
}
function Actuator({ a,b,radius={.075} }) {
  return <group><Rod a={a} b={b} radius={radius} color={C.dark}/><Rod a={a.map((v,i)=>v+(b[i]-v)*.22)} b={a.map((v,i)=>v+(b[i]-v)*.78)} radius={radius*.52} color={C.edge}/><Joint position={a} radius={radius*1.25}/><Joint position={b} radius={radius*1.25}/></group>;
}
function Part({ children, target, threshold, assembly, exploded=false, spread=[0,0,0] }) {
  const ref=useRef();
  useFrame((_,dt)=>{
    if(!ref.current)return;
    const active=THREE.MathUtils.clamp((assembly-threshold)/13,0,1);
    const dest=new THREE.Vector3(target[0]+(exploded?spread[0]:0),target[1]+(exploded?spread[1]:0)+(1-active)*.9,target[2]+(exploded?spread[2]:0));
    ref.current.position.lerp(dest,1-Math.exp(-dt*7));
    ref.current.scale.setScalar(THREE.MathUtils.lerp(.01,1,active));
  });
  return <group ref={ref} position={[target[0],target[1]+.9,target[2]]}>{children}</group>;
}
function Operator() {
  return <group position={[0,0,0]}>
    <mesh position={[0,2.05,0]} castShadow><capsuleGeometry args={[.24,.78,5,10]}/><meshStandardMaterial color={C.operator} roughness={.9}/></mesh>
    <mesh position={[0,2.68,.02]} castShadow><sphereGeometry args={[.22,16,12]}/><meshStandardMaterial color={C.operator}/></mesh>
    <Box position={[0,2.08,.23]} scale={[.32,.38,.035]} color="#34413d"/>
    <Rod a={[-.12,1.72,.02]} b={[-.15,1.12,.08]} radius={.095} color="#35413d"/>
    <Rod a={[.12,1.72,.02]} b={[.15,1.12,.08]} radius={.095} color="#35413d"/>
    <Rod a={[-.13,2.34,0]} b={[-.36,1.95,.08]} radius={.075} color={C.operator}/>
    <Rod a={[.13,2.34,0]} b={[.36,1.95,.08]} radius={.075} color={C.operator}/>
    <Box position={[-.15,.72,.08]} scale={[.2,.12,.36]} color="#27332f"/><Box position={[.15,.72,.08]} scale={[.2,.12,.36]} color="#27332f"/>
  </group>;
}
function LegAssembly({ side, motion }) {
  const thigh=useRef(), shin=useRef();
  useFrame(({clock})=>{const a=motion==='walk'?Math.sin(clock.elapsedTime*2.5+(side==='L'?0:Math.PI))*.22:0;if(thigh.current)thigh.current.rotation.x=a;if(shin.current)shin.current.rotation.x=Math.max(0,-a)*.8;});
  const x=side==='L'?.48:-.48;
  return <group position={[x,1.78,0]}>
    <Joint position={[0,0,0]} radius={.22}/>
    <group ref={thigh}><Box position={[0,-.38,0]} scale={[.54,.86,.62]}/><Box position={[0,-.37,.32]} scale={[.3,.42,.09]} color={C.safety}/><Actuator a={[.2,-.12,-.22]} b={[.2,-.68,-.22]} radius={.055}/></group>
    <Joint position={[0,-.84,0]} radius={.19}/>
    <group ref={shin}><Box position={[0,-1.25,0]} scale={[.48,.78,.56]} color={C.edge}/><Actuator a={[-.2,-.92,-.2]} b={[-.2,-1.55,-.2]} radius={.05}/><Box position={[0,-1.72,.18]} scale={[.66,.28,.92]} color={C.dark}/><Box position={[0,-1.56,.62]} scale={[.52,.08,.12]} color={C.safety}/></group>
  </group>;
}
function ArmAssembly({ side, tool, motion }) {
  const ref=useRef(); const x=side==='L'?-.9:.9;
  useFrame(({clock})=>{if(ref.current)ref.current.rotation.x=motion==='walk'?Math.sin(clock.elapsedTime*2.5+(side==='L'?Math.PI:0))*.12:0;});
  return <group position={[x,2.92,0]} ref={ref}>
    <Joint position={[0,0,0]} radius={.24}/>
    <Box position={[0,-.3,0]} scale={[.52,.68,.58]}/><Box position={[0,-.3,.31]} scale={[.3,.35,.1]} color={C.safety}/>
    <Joint position={[0,-.68,0]} radius={.17}/><Actuator a={[-.22,-.42,-.2]} b={[-.22,-.96,-.2]} radius={.055}/>
    <Box position={[0,-1.04,0]} scale={[.46,.7,.5]} color={C.edge}/><Joint position={[0,-1.43,0]} radius={.15}/>
    <Box position={[0,-1.62,.02]} scale={[.38,.25,.38]} color={C.dark}/>
    {side==='R'&&<group position={[0,-1.82,.04]}>
      <Box position={[0,0,0]} scale={[.34,.16,.34]} color={C.safety}/>
      {tool==='grip'&&<><Box position={[-.13,-.2,.05]} scale={[.075,.34,.1]} color={C.edge}/><Box position={[.13,-.2,.05]} scale={[.075,.34,.1]} color={C.edge}/></>}
      {tool==='breaker'&&<><Box position={[0,-.18,0]} scale={[.4,.38,.42]} color={C.safety}/><Rod a={[0,-.3,.04]} b={[0,-.8,.04]} radius={.085}/></>}
      {tool==='drill'&&<><Box position={[0,-.13,0]} scale={[.4,.3,.4]} color={C.dark}/><mesh position={[0,-.48,.06]}><cylinderGeometry args={[.13,.04,.58,10]}/><meshStandardMaterial color={C.edge} metalness={.8}/></mesh></>}
      <mesh position={[0,-.03,.22]}><torusGeometry args={[.17,.025,8,24]}/><meshStandardMaterial color={C.glow} emissive={C.glow} emissiveIntensity={.4}/></mesh>
    </group>}
  </group>;
}
function Suit({motion,view,tool,assembly}) {
  const root=useRef(); const exploded=view==='exploded';
  useFrame(({clock})=>{if(root.current){root.current.position.y=Math.abs(Math.sin(clock.elapsedTime*2.5))*(motion==='walk'?.035:0);}});
  return <group ref={root}>
    <Operator/>
    <Part threshold={8} assembly={assembly} target={[0,0,0]} exploded={exploded} spread={[0,-.2,0]}>
      <Box position={[0,1.75,-.03]} scale={[1.35,.28,.72]} color={C.frame}/>
      <Joint position={[-.5,1.76,0]} radius={.2}/><Joint position={[.5,1.76,0]} radius={.2}/>
      <Box position={[0,2.45,-.42]} scale={[.88,.95,.48]} color={C.dark}/>
      <Box position={[-.5,2.46,-.43]} scale={[.16,.78,.5]} color={C.safety}/><Box position={[.5,2.46,-.43]} scale={[.16,.78,.5]} color={C.safety}/>
    </Part>
    <Part threshold={18} assembly={assembly} target={[0,0,0]} exploded={exploded} spread={[0,-.8,.25]}>
      <LegAssembly side="L" motion={motion}/><LegAssembly side="R" motion={motion}/>
      <Box position={[0,1.78,0]} scale={[1.18,.3,.72]} color={C.dark}/>
    </Part>
    <Part threshold={36} assembly={assembly} target={[0,0,0]} exploded={exploded} spread={[0,.35,-.7]}>
      <Box position={[0,2.58,0]} scale={[1.5,1.18,.82]} color={view==='internal'?C.frame:C.steel}/>
      <Box position={[0,2.62,.43]} scale={[1.12,.7,.12]} color={view==='internal'?C.dark:C.edge}/>
      <Box position={[0,2.65,.51]} scale={[.48,.08,.025]} color={C.glow}/>
      <Box position={[-.66,2.98,.2]} scale={[.22,.24,.42]} color={C.safety}/><Box position={[.66,2.98,.2]} scale={[.22,.24,.42]} color={C.safety}/>
      <Actuator a={[-.48,2.2,-.38]} b={[-.48,2.9,-.38]}/><Actuator a={[.48,2.2,-.38]} b={[.48,2.9,-.38]}/>
    </Part>
    <Part threshold={53} assembly={assembly} target={[0,0,0]} exploded={exploded} spread={[-1.05,.1,0]}><ArmAssembly side="L" tool={tool} motion={motion}/><ArmAssembly side="R" tool={tool} motion={motion}/></Part>
    <Part threshold={70} assembly={assembly} target={[0,0,0]} exploded={exploded} spread={[0,1.15,0]}>
      <group position={[0,3.55,.04]}><mesh castShadow><cylinderGeometry args={[.36,.43,.48,10]}/><meshStandardMaterial color={C.dark} metalness={.65}/></mesh><Box position={[0,-.02,.35]} scale={[.62,.18,.16]} color={C.steel}/><Box position={[0,0,.44]} scale={[.4,.045,.025]} color={C.glow}/><Box position={[-.4,-.04,0]} scale={[.15,.34,.28]} color={C.safety}/><Box position={[.4,-.04,0]} scale={[.15,.34,.28]} color={C.safety}/></group>
    </Part>
    <Part threshold={84} assembly={assembly} target={[0,0,0]} exploded={exploded} spread={[1.1,.25,.2]}>
      <Box position={[-.68,2.75,.28]} scale={[.18,.62,.58]} color={C.edge}/><Box position={[.68,2.75,.28]} scale={[.18,.62,.58]} color={C.edge}/>
      <Box position={[-.48,1.12,.22]} scale={[.18,.58,.48]} color={C.steel}/><Box position={[.48,1.12,.22]} scale={[.18,.58,.48]} color={C.steel}/>
    </Part>
    {view==='internal'&&<group><Actuator a={[-.48,2.2,-.46]} b={[-.48,2.95,-.46]} radius={.08}/><Actuator a={[.48,2.2,-.46]} b={[.48,2.95,-.46]} radius={.08}/><Rod a={[-.48,1.6,-.35]} b={[-.48,.72,-.35]} radius={.075} color={C.glow}/><Rod a={[.48,1.6,-.35]} b={[.48,.72,-.35]} radius={.075} color={C.glow}/></group>}
  </group>;
}
function Site({onTask,task}) {
  return <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.16,0]} receiveShadow><planeGeometry args={[60,60]}/><meshStandardMaterial color="#343b39" roughness={.94}/></mesh>
    <Grid position={[0,-.145,0]} args={[36,36]} cellSize={1} cellThickness={.5} cellColor="#64716b" sectionSize={5} sectionThickness={1} sectionColor="#a1a99e" fadeDistance={28} infiniteGrid/>
    <Box position={[-4,.28,-1.8]} scale={[1.8,.55,1.2]} color="#6a6251"/><Box position={[-4,.68,-1.8]} scale={[1.65,.22,1.08]} color="#a69a7c"/>
    <Box position={[3.8,.45,-2.8]} scale={[1.25,.9,1.1]} color="#555d59"/><Box position={[3.8,.95,-2.8]} scale={[1.3,.12,1.15]} color={C.safety}/>
    {[[-4.8,0,-4],[-3.2,0,-4],[3.2,0,-4],[4.8,0,-4]].map(([x,y,z],i)=><group key={i}><Rod a={[x,0,z]} b={[x,4.2,z]} radius={.055}/><Rod a={[x,2.1,z]} b={[x+.8,2.1,z]} radius={.035}/></group>)}
    <Rod a={[-4.8,4.2,-4]} b={[-3.2,4.2,-4]} radius={.06}/><Rod a={[3.2,4.2,-4]} b={[4.8,4.2,-4]} radius={.06}/>
    <group position={[-4,.04,-1.8]} onClick={()=>onTask('material')}><mesh><boxGeometry args={[2,.08,1.5]}/><meshBasicMaterial transparent opacity={0}/></mesh><mesh position={[0,.12,.8]}><torusGeometry args={[.55,.035,8,32]}/><meshBasicMaterial color={task==='material'?C.safety:'#9bd4c2'}/></mesh></group>
    <group position={[3.8,.08,-2.8]} onClick={()=>onTask('demolition')}><mesh><boxGeometry args={[1.5,1.1,1.3]}/><meshBasicMaterial transparent opacity={0}/></mesh><mesh position={[0,.7,.75]}><torusGeometry args={[.52,.035,8,32]}/><meshBasicMaterial color={task==='demolition'?C.safety:'#9bd4c2'}/></mesh></group>
    <group position={[0,.02,-5]} onClick={()=>onTask('drilling')}><mesh><boxGeometry args={[1.4,.1,.8]}/><meshBasicMaterial transparent opacity={0}/></mesh><mesh position={[0,.15,.5]}><torusGeometry args={[.42,.035,8,32]}/><meshBasicMaterial color={task==='drilling'?C.safety:'#9bd4c2'}/></mesh></group>
  </group>;
}
function Lights(){return <><ambientLight intensity={.72}/><hemisphereLight args={['#d8e0d9','#252b2a',1.1]}/><directionalLight position={[5,9,6]} intensity={2.1} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/><spotLight position={[-6,8,2]} angle={.45} penumbra={.8} intensity={38} color="#a9c8bd"/></>;}
function CameraRig(){const controls=useRef();useEffect(()=>{const reset=()=>{if(controls.current){controls.current.target.set(0,1.7,0);controls.current.object.position.set(7,5.2,9);controls.current.update();}};window.addEventListener('forge-reset-camera',reset);return()=>window.removeEventListener('forge-reset-camera',reset);},[]);return <><PerspectiveCamera makeDefault position={[7,5.2,9]} fov={42}/><OrbitControls ref={controls} target={[0,1.7,0]} minDistance={4.5} maxDistance={18} maxPolarAngle={Math.PI/2.02} enableDamping dampingFactor={.07}/></>;}
export default function ForgeScene({motion,view,tool,assembly,site,onTask,task}) {
  return <Canvas shadows dpr={[1,1.35]} gl={{antialias:true,powerPreference:'low-power'}}><color attach="background" args={['#aeb8b1']}/><fog attach="fog" args={['#aeb8b1',14,28]}/><Lights/><CameraRig/>{site&&<Site onTask={onTask} task={task}/>}<Suit motion={motion} view={view} tool={tool} assembly={assembly}/><ContactShadows position={[0,-.14,0]} opacity={.42} scale={12} blur={2.5} far={5}/></Canvas>;
}
