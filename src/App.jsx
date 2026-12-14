import {useEffect,useState} from 'react';
import {Box, Crosshair, Info, Maximize2, Move3D, Package, RotateCcw, Shield, Wrench} from 'lucide-react';
import ForgeScene from './ForgeScene.jsx';
export default function App(){
 const [message,setMessage]=useState('SYSTEM ONLINE · APPROACH A LOAD TO INTERACT'),[onFoot,setOnFoot]=useState(false),[help,setHelp]=useState(true),[tool,setTool]=useState('MANIPULATOR');
 useEffect(()=>{const t=setTimeout(()=>setMessage(''),4200);return()=>clearTimeout(t)},[message]);
 const press=(key)=>{window.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}));setTimeout(()=>window.dispatchEvent(new KeyboardEvent('keyup',{key,bubbles:true})),90)};
 const touch=(key)=>({onPointerDown:e=>{e.preventDefault();window.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}))},onPointerUp:e=>{e.preventDefault();window.dispatchEvent(new KeyboardEvent('keyup',{key,bubbles:true}))},onPointerLeave:e=>window.dispatchEvent(new KeyboardEvent('keyup',{key,bubbles:true}))});
 return <main className="forge-app">
 <header className="forge-top"><div className="forge-brand"><span className="forge-symbol">F</span><span>FORGE <small>FIELD SYSTEMS</small></span></div><div className="top-state"><i/> LIVE SIMULATION <b>/</b> BAY 07</div><button className="top-help" onClick={()=>setHelp(v=>!v)}><Info size={15}/> GUIDE</button></header>
 <section className="game-view"><ForgeScene onMessage={setMessage} onExit={setOnFoot} onTool={setTool}/>
 <div className="hud-left"><span className="hud-kicker">INDUSTRIAL TEST FACILITY</span><strong>SECTOR 07 <em>·</em> LOAD HANDLING</strong><span className="hud-coord">POSITION / LIVE TRACKING</span></div>
 <div className="hud-right"><span className="hud-kicker">UNIT STATUS</span><strong>{onFoot?'OPERATOR OUTSIDE':'EXOSUIT LINKED'}</strong><span className="status-line"><i/> {onFoot?'SUIT PARKED':'ALL SYSTEMS NOMINAL'}</span></div>
 <div className="crosshair"><span/></div>
 {message&&<div className="toast"><i/>{message}</div>}
 {help&&<div className="guide-card"><div className="guide-head"><span><Info size={14}/> FIELD GUIDE</span><button onClick={()=>setHelp(false)}>×</button></div><p>Move through the bay. Approach a marked load and interact with it. Carry it to another location and release.</p><div className="guide-row"><kbd>W A S D</kbd><span>MOVE</span><kbd>SHIFT</kbd><span>BOOST</span></div><div className="guide-row"><kbd>E</kbd><span>PICK UP / DROP</span></div><div className="guide-row"><kbd>X</kbd><span>EXIT / ENTER SUIT</span></div><div className="guide-row"><kbd>1 2 3</kbd><span>CHANGE TOOL</span></div></div>}
 <div className="bottom-hud"><div className="tool-indicator"><Wrench size={14}/><span>RIGHT ARM <b>{tool}</b></span></div><div className="tool-keys"><button onClick={()=>press('1')}>1 <small>GRIP</small></button><button onClick={()=>press('2')}>2 <small>BREAKER</small></button><button onClick={()=>press('3')}>3 <small>DRILL</small></button></div><button className="egress" onClick={()=>press('x')}><Move3D size={14}/>{onFoot?'ENTER SUIT':'EXIT SUIT'} <kbd>X</kbd></button></div>
 <div className="mobile-controls"><div className="dpad"><button {...touch('w')}>▲</button><div><button {...touch('a')}>◀</button><button {...touch('s')}>▼</button><button {...touch('d')}>▶</button></div></div><div className="mobile-actions"><button {...touch('shift')}>BOOST</button><button onClick={()=>press('e')}>INTERACT</button><button onClick={()=>press('x')}>{onFoot?'ENTER':'EXIT'}</button></div></div>
 </section>
 <footer className="forge-footer"><span><i/> CONCEPT SIMULATION · NOT FOR FIELD USE</span><span>FORGE LABS <b>—</b> EXPERIMENTAL HUMAN-MACHINE SYSTEMS</span><span>BUILD 003</span></footer>
 <div className="portrait-gate"><div className="rotate-icon">↻</div><strong>ROTATE TO LANDSCAPE</strong><span>FORGE is designed for a wide interactive viewport.</span></div>
 </main>
}