import { useState } from 'react';
import { Activity, Box, ChevronDown, CircleHelp, Crosshair, Expand, Eye, Gauge, Hammer, Layers3, Play, RotateCcw, Scan, Settings2, Shield, Wrench } from 'lucide-react';
import ForgeScene from './ForgeScene.jsx';

const tools = [
  { id: 'grip', name: 'Manipulator', detail: 'Precision handling', icon: '◈' },
  { id: 'breaker', name: 'Hydraulic breaker', detail: 'Demolition module', icon: '⌁' },
  { id: 'drill', name: 'Core drill', detail: 'Boring module', icon: '⟲' }
];

export default function App() {
  const [motion, setMotion] = useState('idle');
  const [view, setView] = useState('exterior');
  const [tool, setTool] = useState('grip');
  const [assembly, setAssembly] = useState(100);
  const [showHelp, setShowHelp] = useState(false);
  const [site, setSite] = useState(true);
  const selectedTool = tools.find(item => item.id === tool);

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" aria-label="FORGE home"><span className="brand-mark">F</span><span>FORGE<span className="brand-sub"> / FIELD SYSTEMS</span></span></a>
      <div className="top-center"><span className="live-dot" /> SIMULATION ENVIRONMENT <span className="top-divider">/</span> UNIT 001</div>
      <div className="top-actions"><span className="version">PRE-ALPHA 0.1</span><button className="icon-button" onClick={() => setShowHelp(!showHelp)} aria-label="Help"><CircleHelp size={17}/></button></div>
    </header>

    <section className="workspace">
      <div className="scene-wrap">
        <div className="scene-grid" />
        <ForgeScene motion={motion} view={view} tool={tool} assembly={assembly} site={site} />
        <div className="scene-label scene-label-top"><span className="label-kicker">ACTIVE BAY</span><strong>CONSTRUCTION SITE // 07</strong></div>
        <div className="scene-label scene-label-bottom"><span className="axis-dot" /> LIVE 3D VIEW <span className="scene-coord">X 00.42&nbsp;&nbsp; Y 01.80&nbsp;&nbsp; Z 00.00</span></div>
        <div className="view-tools">
          <button title="Reset camera" onClick={() => window.dispatchEvent(new Event('forge-reset-camera'))}><RotateCcw size={15}/></button>
          <button title="Toggle construction site" className={site ? 'active' : ''} onClick={() => setSite(!site)}><Expand size={15}/></button>
        </div>
        {showHelp && <div className="help-popover"><strong>VIEW CONTROLS</strong><p>Drag to orbit around the suit.</p><p>Scroll to zoom. Right-drag to pan.</p><p>Use the left panel to change modules and inspection modes.</p><button onClick={() => setShowHelp(false)}>GOT IT</button></div>}
      </div>

      <aside className="control-panel">
        <div className="panel-heading"><div><span className="eyebrow">SYSTEM CONFIGURATION</span><h1>EXOSUIT <span>001</span></h1></div><span className="status-pill"><i/> ONLINE</span></div>
        <div className="panel-scroll">
          <section className="control-section">
            <div className="section-title"><span>01 / MOTION PROFILE</span><Activity size={15}/></div>
            <div className="segmented">
              <button className={motion === 'idle' ? 'selected' : ''} onClick={() => setMotion('idle')}>STANDBY</button>
              <button className={motion === 'walk' ? 'selected' : ''} onClick={() => setMotion('walk')}>WALK CYCLE</button>
            </div>
            <div className="motion-readout"><span className="pulse-bars"><i/><i/><i/><i/></span><span>{motion === 'idle' ? 'MOTION LOCKED' : 'GAIT SEQUENCE ACTIVE'}</span><span className="readout-value">{motion === 'idle' ? '0.0' : '1.2'} <small>m/s</small></span></div>
          </section>

          <section className="control-section">
            <div className="section-title"><span>02 / INSPECTION MODE</span><Scan size={15}/></div>
            <div className="mode-list">
              {[['exterior','Exterior shell','Full armor assembly',Shield],['internal','Internal systems','Actuators & frame',Settings2],['exploded','Exploded view','Component separation',Layers3]].map(([id,name,desc,Icon]) =>
                <button key={id} className={'mode-option ' + (view === id ? 'selected' : '')} onClick={() => setView(id)}>
                  <span className="mode-icon"><Icon size={17}/></span><span className="mode-copy"><strong>{name}</strong><small>{desc}</small></span><span className="mode-radio"/>
                </button>
              )}
            </div>
          </section>

          <section className="control-section">
            <div className="section-title"><span>03 / RIGHT ARM PAYLOAD</span><Wrench size={15}/></div>
            <div className="tool-list">
              {tools.map(item => <button key={item.id} className={'tool-option ' + (tool === item.id ? 'selected' : '')} onClick={() => setTool(item.id)}>
                <span className="tool-symbol">{item.icon}</span><span><strong>{item.name}</strong><small>{item.detail}</small></span><span className="tool-check">{tool === item.id ? '●' : '○'}</span>
              </button>)}
            </div>
            <div className="payload-note"><Hammer size={13}/> <span>MODULE: {selectedTool.name.toUpperCase()}</span><span className="payload-ready">ATTACHED</span></div>
          </section>

          <section className="control-section assembly-section">
            <div className="section-title"><span>04 / SUIT DEPLOYMENT</span><Box size={15}/></div>
            <div className="assembly-heading"><span>Assembly sequence</span><strong>{Math.round(assembly)}%</strong></div>
            <input aria-label="Assembly progress" className="assembly-slider" type="range" min="0" max="100" value={assembly} onChange={e => setAssembly(Number(e.target.value))} />
            <div className="slider-labels"><span>DISASSEMBLED</span><span>DEPLOYED</span></div>
            <button className="deploy-button" onClick={() => setAssembly(assembly === 100 ? 0 : 100)}><Play size={14} fill="currentColor"/>{assembly === 100 ? 'REVERSE ASSEMBLY' : 'RUN ASSEMBLY SEQUENCE'}</button>
          </section>
        </div>
        <footer className="panel-footer"><span><span className="footer-dot"/> ALL SYSTEMS NOMINAL</span><span>FORGE LABS © 2026</span></footer>
      </aside>
    </section>
    <footer className="bottom-bar"><span>CONCEPT PROTOTYPE <b>•</b> NOT FOR FIELD USE</span><span>MECHANICAL ASSISTANCE // HUMAN-CENTRED DESIGN</span><span>BUILD 001.04</span></footer>
  </main>;
}