import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Grid, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const steel = '#596363', dark = '#20292a', edge = '#89918a', safety = '#d77a36', glow = '#9bd4c2';

function Box({ position, scale, color = steel, rotation, bevel = 0.06 }) {
  return <mesh position={position} scale={scale} rotation={rotation} castShadow receiveShadow>
    <boxGeometry args={[1,1,1]} />
    <meshStandardMaterial color={color} roughness={0.72} metalness={0.38} />
  </mesh>;
}
function Joint({ position, radius = 0.16 }) {
  return <mesh position={position} castShadow><sphereGeometry args={[radius,16,12]}/><meshStandardMaterial color={dark} metalness={0.72} roughness={0.35}/></mesh>;
}
function Rod({ a, b, radius = 0.045, color = '#aab2a9' }) {
  const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b);
  const direction = new THREE.Vector3().subVectors(end,start);
  const mid = new THREE.Vector3().addVectors(start,end).multiplyScalar(0.5);
  const ref = useRef();
  useEffect(() => { if (ref.current) { ref.current.position.copy(mid); ref.current.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), direction.clone().normalize()); } }, []);
  return <mesh ref={ref} castShadow><cylinderGeometry args={[radius,radius,direction.length(),8]}/><meshStandardMaterial color={color} metalness={0.8} roughness={0.3}/></mesh>;
}
function WarningStripe({ position, rotation = [0,0,0] }) {
  return <mesh position={position} rotation={rotation}><boxGeometry args={[0.42,0.035,0.012]}/><meshStandardMaterial color={safety} metalness={0.2}/></mesh>;
}
function Exosuit({ motion, view, tool, assembly }) {
  const root = useRef(), leftLeg = useRef(), rightLeg = useRef(), leftArm = useRef(), rightArm = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const gait = motion === 'walk' ? 0.48 : 0;
    if (leftLeg.current) leftLeg.current.rotation.x = Math.sin(t * 3.2) * gait;
    if (rightLeg.current) rightLeg.current.rotation.x = -Math.sin(t * 3.2) * gait;
    if (leftArm.current) leftArm.current.rotation.x = -Math.sin(t * 3.2) * gait * 0.55;
    if (rightArm.current) rightArm.current.rotation.x = Math.sin(t * 3.2) * gait * 0.55;
    if (root.current) root.current.position.y = Math.abs(Math.sin(t * 3.2)) * gait * 0.075;
  });
  const exploded = view === 'exploded';
  const internal = view === 'internal';
  const spread = exploded ? 1 : 0;
  const lift = (100 - assembly) / 100;
  return <group ref={root} position={[0, -0.12, 0]} scale={0.92}>
    <group position={[0, lift * 0.72, 0]}>
      {/* backpack power and cooling pack */}
      <group position={[0,2.62,-0.48]}>
        <Box position={[0,0,0]} scale={[0.92,1.02,0.46]} color={dark}/>
        <Box position={[-0.53,0.02,-0.02]} scale={[0.18,0.82,0.48]} color={safety}/>
        <Box position={[0.53,0.02,-0.02]} scale={[0.18,0.82,0.48]} color={safety}/>
        <Box position={[0,0.05,-0.28]} scale={[0.5,0.62,0.06]} color={edge}/>
        <mesh position={[0,0.08,-0.33]}><circleGeometry args={[0.19,24]}/><meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={0.8}/></mesh>
      </group>
      {/* torso and chest */}
      <group position={[0,2.52,0]}>
        <Box position={[0,0,0]} scale={[1.38,1.22,0.72]} color={internal ? dark : steel}/>
        <Box position={[0,0.12,0.39]} scale={[1.08,0.72,0.16]} color={internal ? '#263b3a' : '#a1a69b'}/>
        <Box position={[0,0.13,0.49]} scale={[0.55,0.28,0.045]} color={dark}/>
        <Box position={[0,0.12,0.525]} scale={[0.34,0.055,0.02]} color={glow}/>
        <Box position={[-0.59,0.42,0.2]} scale={[0.24,0.22,0.42]} color={safety}/>
        <Box position={[0.59,0.42,0.2]} scale={[0.24,0.22,0.42]} color={safety}/>
        <WarningStripe position={[-0.69,0.38,0.415]}/>
        <WarningStripe position={[0.69,0.38,0.415]}/>
        <Box position={[0,-0.58,0.02]} scale={[0.82,0.32,0.55]} color={dark}/>
        <Joint position={[0,-0.64,0.12]} radius={0.22}/>
      </group>
      {/* head / sensor helmet */}
      <group position={[0,3.42,0.04]}>
        <mesh castShadow><cylinderGeometry args={[0.35,0.42,0.48,8]}/><meshStandardMaterial color={dark} metalness={0.62} roughness={0.4}/></mesh>
        <Box position={[0,-0.02,0.34]} scale={[0.58,0.18,0.16]} color={steel}/>
        <Box position={[0,-0.01,0.43]} scale={[0.38,0.045,0.025]} color={glow}/>
        <Box position={[-0.39,-0.05,0]} scale={[0.16,0.35,0.28]} color={safety}/>
        <Box position={[0.39,-0.05,0]} scale={[0.16,0.35,0.28]} color={safety}/>
        <Box position={[0,0.25,-0.02]} scale={[0.42,0.12,0.38]} color={edge}/>
      </group>
      {/* shoulder and arms */}
      <group position={[-0.86,2.92,0]} ref={leftArm}>
        <Joint position={[0,0,0]} radius={0.24}/>
        <Box position={[-0.12,-0.28,0]} scale={[0.48,0.66,0.56]} color={steel}/>
        <Box position={[-0.12,-0.3,0.3]} scale={[0.27,0.34,0.12]} color={safety}/>
        <Joint position={[-0.12,-0.68,0]} radius={0.17}/>
        <Rod a={[-0.28,-0.48,-0.2]} b={[-0.28,-0.96,-0.2]}/>
        <Box position={[-0.12,-1.02,0]} scale={[0.42,0.68,0.48]} color={edge}/>
        <Box position={[-0.12,-1.08,0.26]} scale={[0.25,0.3,0.06]} color={dark}/>
        <Joint position={[-0.12,-1.4,0]} radius={0.14}/>
        <Box position={[-0.12,-1.59,0.03]} scale={[0.34,0.25,0.34]} color={dark}/>
        <Box position={[-0.12,-1.75,0.06]} scale={[0.26,0.12,0.3]} color={steel}/>
      </group>
      <group position={[0.86,2.92,0]} ref={rightArm}>
        <Joint position={[0,0,0]} radius={0.24}/>
        <Box position={[0.12,-0.28,0]} scale={[0.48,0.66,0.56]} color={steel}/>
        <Box position={[0.12,-0.3,0.3]} scale={[0.27,0.34,0.12]} color={safety}/>
        <Joint position={[0.12,-0.68,0]} radius={0.17}/>
        <Rod a={[0.28,-0.48,-0.2]} b={[0.28,-0.96,-0.2]}/>
        <Box position={[0.12,-1.02,0]} scale={[0.42,0.68,0.48]} color={edge}/>
        <Box position={[0.12,-1.08,0.26]} scale={[0.25,0.3,0.06]} color={dark}/>
        <Joint position={[0.12,-1.4,0]} radius={0.14}/>
        {tool === 'grip' && <group position={[0.12,-1.66,0.04]}><Box position={[0,0,0]} scale={[0.28,0.25,0.3]} color={dark}/><Box position={[-0.13,-0.18,0.05]} scale={[0.08,0.3,0.1]} color={edge}/><Box position={[0.13,-0.18,0.05]} scale={[0.08,0.3,0.1]} color={edge}/></group>}
        {tool === 'breaker' && <group position={[0.12,-1.75,0.04]}><Box position={[0,0,0]} scale={[0.34,0.42,0.36]} color={safety}/><Rod a={[0,-0.18,0.04]} b={[0,-0.62,0.04]} radius={0.08}/><Joint position={[0,-0.66,0.04]} radius={0.1}/></group>}
        {tool === 'drill' && <group position={[0.12,-1.74,0.04]}><Box position={[0,0,0]} scale={[0.34,0.34,0.38]} color={dark}/><mesh position={[0,-0.32,0.06]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[0.12,0.035,0.58,8]}/><meshStandardMaterial color={edge} metalness={0.8}/></mesh></group>}
      </group>
      {/* hips and legs */}
      <group position={[0,1.78,0]}>
        <Box position={[0,0,0]} scale={[1.02,0.36,0.66]} color={dark}/>
        <Joint position={[-0.43,-0.05,0]} radius={0.22}/><Joint position={[0.43,-0.05,0]} radius={0.22}/>
      </group>
      <group position={[-0.43,1.68,0]} ref={leftLeg}>
        <Box position={[0,-0.38,0]} scale={[0.48,0.82,0.56]} color={steel}/>
        <Box position={[0,-0.38,0.3]} scale={[0.26,0.38,0.08]} color={safety}/>
        <Joint position={[0,-0.82,0]} radius={0.18}/>
        <Rod a={[0.17,-0.56,-0.2]} b={[0.17,-1.1,-0.2]} radius={0.05}/>
        <Box position={[0,-1.25,0]} scale={[0.42,0.78,0.5]} color={edge}/>
        <Box position={[0,-1.5,0.22]} scale={[0.3,0.28,0.12]} color={dark}/>
        <Box position={[0,-1.72,0.2]} scale={[0.58,0.28,0.88]} color={dark}/>
        <Box position={[0,-1.58,0.58]} scale={[0.5,0.08,0.12]} color={safety}/>
      </group>
      <group position={[0.43,1.68,0]} ref={rightLeg}>
        <Box position={[0,-0.38,0]} scale={[0.48,0.82,0.56]} color={steel}/>
        <Box position={[0,-0.38,0.3]} scale={[0.26,0.38,0.08]} color={safety}/>
        <Joint position={[0,-0.82,0]} radius={0.18}/>
        <Rod a={[-0.17,-0.56,-0.2]} b={[-0.17,-1.1,-0.2]} radius={0.05}/>
        <Box position={[0,-1.25,0]} scale={[0.42,0.78,0.5]} color={edge}/>
        <Box position={[0,-1.5,0.22]} scale={[0.3,0.28,0.12]} color={dark}/>
        <Box position={[0,-1.72,0.2]} scale={[0.58,0.28,0.88]} color={dark}/>
        <Box position={[0,-1.58,0.58]} scale={[0.5,0.08,0.12]} color={safety}/>
      </group>
      {internal && <group><Rod a={[-0.45,2.9,-0.35]} b={[-0.25,1.9,-0.35]} radius={0.075} color={glow}/><Rod a={[0.45,2.9,-0.35]} b={[0.25,1.9,-0.35]} radius={0.075} color={glow}/><Rod a={[-0.4,1.55,-0.25]} b={[-0.4,0.7,-0.25]} radius={0.075} color={glow}/><Rod a={[0.4,1.55,-0.25]} b={[0.4,0.7,-0.25]} radius={0.075} color={glow}/></group>}
    </group>
    {exploded && <group><Box position={[0,4.4,0]} scale={[0.7,0.22,0.6]} color={safety}/><Box position={[-1.55,2.7,0]} scale={[0.3,0.5,0.3]} color={edge}/><Box position={[1.55,2.7,0]} scale={[0.3,0.5,0.3]} color={edge}/><Box position={[-0.55,-0.1,0]} scale={[0.3,0.45,0.3]} color={edge}/><Box position={[0.55,-0.1,0]} scale={[0.3,0.45,0.3]} color={edge}/></group>}
  </group>;
}

function Site() {
  return <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.16,0]} receiveShadow><planeGeometry args={[60,60]}/><meshStandardMaterial color="#343b39" roughness={0.94}/></mesh>
    <Grid position={[0,-0.145,0]} args={[36,36]} cellSize={1} cellThickness={0.5} cellColor="#64716b" sectionSize={5} sectionThickness={1} sectionColor="#a1a99e" fadeDistance={28} infiniteGrid />
    {/* pallets and material stacks */}
    <Box position={[-4,0.28,-1.8]} scale={[1.8,0.55,1.2]} color="#6a6251"/>
    <Box position={[-4,0.68,-1.8]} scale={[1.65,0.22,1.08]} color="#a69a7c"/>
    <Box position={[3.8,0.45,-2.8]} scale={[1.25,0.9,1.1]} color="#555d59"/>
    <Box position={[3.8,0.95,-2.8]} scale={[1.3,0.12,1.15]} color={safety}/>
    {/* scaffold uprights and rails */}
    {[[-4.8,0,-4],[-3.2,0,-4],[3.2,0,-4],[4.8,0,-4]].map(([x,y,z],i)=><group key={i}><Rod a={[x,0,z]} b={[x,4.2,z]} radius={0.055}/><Rod a={[x,2.1,z]} b={[x+0.8,2.1,z]} radius={0.035}/></group>)}
    <Rod a={[-4.8,4.2,-4]} b={[-3.2,4.2,-4]} radius={0.06}/><Rod a={[3.2,4.2,-4]} b={[4.8,4.2,-4]} radius={0.06}/>
    <Box position={[-5.8,1.2,-1]} scale={[0.16,2.4,0.16]} color={safety}/>
    <Box position={[-5.8,2.4,-1]} scale={[0.8,0.12,0.16]} color={safety}/>
    <Box position={[5.2,0.5,1.2]} scale={[1.3,1,1.2]} color="#5b625e"/>
  </group>;
}
function Lights() {
  return <><ambientLight intensity={0.7}/><hemisphereLight args={['#d8e0d9','#252b2a',1.1]}/><directionalLight position={[5,9,6]} intensity={2.1} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/><spotLight position={[-6,8,2]} angle={0.45} penumbra={0.8} intensity={55} color="#a9c8bd"/></>;
}
function CameraRig() {
  const controls = useRef();
  useEffect(() => {
    const reset = () => { if (controls.current) { controls.current.target.set(0,1.7,0); controls.current.object.position.set(7,5.2,9); controls.current.update(); } };
    window.addEventListener('forge-reset-camera', reset);
    return () => window.removeEventListener('forge-reset-camera', reset);
  }, []);
  return <><PerspectiveCamera makeDefault position={[7,5.2,9]} fov={42}/><OrbitControls ref={controls} target={[0,1.7,0]} minDistance={4.5} maxDistance={18} maxPolarAngle={Math.PI/2.02} enableDamping dampingFactor={0.07}/></>;
}
export default function ForgeScene({ motion, view, tool, assembly, site }) {
  return <Canvas shadows dpr={[1,1.5]} gl={{ antialias: true, powerPreference: 'low-power' }}>
    <color attach="background" args={['#aeb8b1']}/>
    <fog attach="fog" args={['#aeb8b1',14,28]}/>
    <Lights/><CameraRig/>
    {site && <Site/>}
    <Exosuit motion={motion} view={view} tool={tool} assembly={assembly}/>
    <ContactShadows position={[0,-0.14,0]} opacity={0.42} scale={12} blur={2.5} far={5}/>
  </Canvas>;
}