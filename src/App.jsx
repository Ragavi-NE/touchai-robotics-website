import React, { useMemo, useState } from "react";

const stages = [
  { n:"01", title:"Flexible electronic skin", tag:"SENSE", desc:"Three sensing channels collect complementary information at the contact surface.", details:["Pressure sensing — contact force","Slip sensing — micro-vibrations associated with slip","Texture sensing — surface-pattern information"] },
  { n:"02", title:"Signal conditioning", tag:"PREPARE", desc:"Raw sensor signals are filtered, calibrated and digitized before inference.", details:["Noise filtering","Sensor calibration","Signal digitization"] },
  { n:"03", title:"On-device Edge AI", tag:"INTERPRET", desc:"Three parallel inference tasks interpret tactile information locally, close to the robot.", details:["Tactile object detection and recognition","Force and texture classification","Slip detection"] },
  { n:"04", title:"Adaptive control logic", tag:"DECIDE", desc:"The interpreted contact information informs grip-force and manipulation adjustments.", details:["Fuse inference outputs","Adjust grip force","Update manipulation strategy"] },
  { n:"05", title:"Robotic actuation", tag:"RESPOND", desc:"The robot executes the grasp and returns to sensing through a closed-loop feedback cycle.", details:["Execute grasp","Monitor contact again","Continue feedback and correction"] }
];

const applications = [
  ["01","Delicate object handling","Explore how tactile feedback could help a robot handle objects that may be damaged by excessive force.","◈"],
  ["02","Industrial automation","Consider contact-aware gripping for varied shapes, textures and object conditions.","⌘"],
  ["03","Healthcare robotics","Explore the potential for safer, more controlled physical interaction.","✚"],
  ["04","Human–robot interaction","Understand why contact and slip awareness matter when robots interact physically with people.","◎"]
];

function Icon({ children }) { return <span className="icon" aria-hidden="true">{children}</span>; }
function SectionTitle({ eyebrow, title, body }) {
  return <div className="section-title"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{body && <p>{body}</p>}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState("simple");
  const [activeStage, setActiveStage] = useState(0);
  const [objectType, setObjectType] = useState("Fragile object");
  const [pressure, setPressure] = useState(42);
  const [texture, setTexture] = useState("Smooth");
  const [slip, setSlip] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [networkDelay, setNetworkDelay] = useState(180);

  const response = useMemo(() => {
    if (slip) return {title:"Slip detected — adjust grip", copy:"The simulated slip signal suggests the controller should respond by increasing grip stability."};
    if (pressure > 75) return {title:"High contact pressure — reduce grip", copy:"The simulated pressure is high. A gentler grip is recommended, especially for a fragile object."};
    if (pressure < 25) return {title:"Low contact pressure — check stability", copy:"The simulated pressure is low. The robot may need to increase grip force to maintain contact."};
    return {title:"Contact appears stable", copy:"The simulated pressure is within the demonstration's middle range. Continue monitoring for slip."};
  }, [pressure, slip]);

  const edgeEstimate = 18;
  const nav = [["Research","research"],["How it works","architecture"],["Tactile lab","lab"],["Applications","applications"],["About","about"]];

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#home" aria-label="TOUCHAI home"><span className="brand-mark">T</span><span>TOUCH<span className="brand-light">AI</span><small>TACTILE INTELLIGENCE LAB</small></span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {nav.map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="#lab">Explore the lab <span>↗</span></a>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grid"></div><div className="hero-glow"></div>
        <div className="hero-content">
          <div className="status-pill"><span className="pulse"></span> RESEARCH-INSPIRED INTERACTIVE EXPERIENCE</div>
          <h1>What if robots<br/>could <span>feel?</span></h1>
          <p className="hero-lead">Exploring a smarter way for robots to understand contact, pressure, texture and slip — combining electronic skin with Edge AI.</p>
          <div className="hero-actions"><a className="button primary" href="#research">Explore the research <span>→</span></a><a className="button secondary" href="#lab"><span className="play">▶</span> Try tactile lab</a></div>
          <div className="hero-metrics"><div><b>03</b><span>tactile channels</span></div><div><b>05</b><span>architecture stages</span></div><div><b>01</b><span>closed-loop concept</span></div></div>
        </div>
        <div className="hero-visual" aria-label="Stylized illustration of a robotic hand with glowing tactile sensor points">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="orbit orbit-three"></div>
          <div className="visual-label label-top"><span className="tiny-dot"></span> TACTILE SENSOR ARRAY</div>
          <div className="hand-illustration">
            <div className="palm"><i className="sensor s1"></i><i className="sensor s2"></i><i className="sensor s3"></i><i className="sensor s4"></i></div>
            <div className="finger f1"><i className="joint"></i><i className="sensor"></i></div>
            <div className="finger f2"><i className="joint"></i><i className="sensor"></i></div>
            <div className="finger f3"><i className="joint"></i><i className="sensor"></i></div>
            <div className="finger f4"><i className="joint"></i><i className="sensor"></i></div>
            <div className="thumb"><i className="joint"></i><i className="sensor"></i></div>
          </div>
          <div className="visual-label label-bottom"><span className="signal-bars"><i></i><i></i><i></i></span> EDGE INFERENCE READY</div>
          <div className="float-chip chip-a">PRESSURE <b>●</b></div><div className="float-chip chip-b">SLIP <b>●</b></div><div className="float-chip chip-c">TEXTURE <b>●</b></div>
        </div>
        <a className="scroll-hint" href="#research"><span></span> SCROLL TO EXPLORE</a>
      </section>

      <section className="quick-explain" id="research">
        <div className="quick-label">THE IDEA IN 60 SECONDS</div>
        <div className="quick-copy"><h2>Seeing an object is only half the story.</h2><p>A camera can help a robot locate an object. But during contact, touch can reveal how hard the robot is pressing, whether the object is slipping and what the surface feels like. TOUCHAI explains a proposed framework that processes these tactile signals locally so they can inform robotic actions.</p></div>
        <div className="sense-row"><div><span className="sense-icon">◉</span><b>SEE</b><small>Visual context</small></div><div className="sense-plus">+</div><div><span className="sense-icon">⌁</span><b>FEEL</b><small>Tactile feedback</small></div><div className="sense-arrow">→</div><div><span className="sense-icon response-icon">↗</span><b>RESPOND</b><small>Adaptive action</small></div></div>
      </section>

      <section className="section problem-section">
        <SectionTitle eyebrow="01 / THE MOTIVATION" title="Why give robots a sense of touch?" body="Robotic manipulation is not just about reaching an object. It is also about understanding what happens at the moment of contact."/>
        <div className="problem-grid">
          <article className="problem-card"><span className="card-symbol">◉</span><h3>Vision has limits</h3><p>Visual information alone may not reveal contact force, local texture or the onset of slip during physical interaction.</p></article>
          <article className="problem-card"><span className="card-symbol">⌁</span><h3>Touch adds context</h3><p>Tactile signals can provide complementary information about pressure, surface properties and contact conditions.</p></article>
          <article className="problem-card"><span className="card-symbol">ϟ</span><h3>Response time matters</h3><p>Remote processing can introduce communication delay. Local inference is proposed to keep tactile interpretation close to the robot.</p></article>
        </div>
      </section>

      <section className="section architecture-section" id="architecture">
        <SectionTitle eyebrow="02 / THE PROPOSED FRAMEWORK" title="From sensing to action." body="Explore the five modules in the proposed Smart Electronic Skin and Edge AI architecture. Select a stage to see its role."/>
        <div className="architecture-layout">
          <div className="stage-list">
            {stages.map((s,i)=><button key={s.n} className={`stage-button ${activeStage===i?"selected":""}`} onClick={()=>setActiveStage(i)}><span className="stage-number">{s.n}</span><span className="stage-name">{s.title}</span><span className="stage-tag">{s.tag}</span><span className="stage-chevron">↗</span></button>)}
          </div>
          <div className="stage-detail">
            <div className="detail-top"><span>MODULE {stages[activeStage].n}</span><span className="live-indicator">● FRAMEWORK FLOW</span></div>
            <div className="detail-icon">{["⌁","≋","✳","⟡","↗"][activeStage]}</div>
            <h3>{stages[activeStage].title}</h3><p>{stages[activeStage].desc}</p>
            <ul>{stages[activeStage].details.map(d=><li key={d}><span>✓</span>{d}</li>)}</ul>
            <div className="detail-footer"><span>PROPOSED ARCHITECTURE</span><span>{stages[activeStage].n} / 05</span></div>
          </div>
        </div>
        <div className="feedback-note"><span>↶</span><p><b>Closed-loop feedback:</b> after actuation, the robotic system returns to the contact interface. New sensor information can inform further adjustment.</p></div>
      </section>

      <section className="section lab-section" id="lab">
        <div className="lab-heading"><div><div className="eyebrow">03 / INTERACTIVE DEMONSTRATION</div><h2>Enter the <span>Tactile Lab.</span></h2><p>Change the simulated contact conditions and explore how a tactile-aware controller might respond.</p></div><div className="simulation-badge"><span className="pulse"></span> SIMULATION MODE</div></div>
        <div className="lab-console">
          <div className="lab-controls">
            <div className="control-group"><label>01 / OBJECT TYPE</label><div className="object-options">{["Cube","Sphere","Fragile object","Textured object"].map(o=><button key={o} onClick={()=>{setObjectType(o);setAnalyzed(false)}} className={objectType===o?"active":""}>{o}</button>)}</div></div>
            <div className="control-group"><div className="range-label"><label>02 / CONTACT PRESSURE</label><b>{pressure}%</b></div><input type="range" min="0" max="100" value={pressure} onChange={e=>{setPressure(+e.target.value);setAnalyzed(false)}}/><div className="range-scale"><span>LOW</span><span>HIGH</span></div></div>
            <div className="control-group"><label>03 / SURFACE TEXTURE</label><select value={texture} onChange={e=>{setTexture(e.target.value);setAnalyzed(false)}}><option>Smooth</option><option>Rough</option><option>Soft</option><option>Patterned</option></select></div>
            <div className="control-group"><label>04 / SLIP CONDITION</label><button className={`slip-toggle ${slip?"on":""}`} onClick={()=>{setSlip(!slip);setAnalyzed(false)}}><span className="toggle-dot"></span>{slip?"Slip signal detected":"No slip signal"}</button></div>
            <button className="button primary analyze-button" onClick={()=>setAnalyzed(true)}>Analyze tactile response <span>→</span></button>
          </div>
          <div className="lab-display">
            <div className="display-top"><span>TACTILE SENSOR VIEW</span><span>DEMO / 001</span></div>
            <div className={`object-stage ${objectType==="Sphere"?"sphere-stage":objectType==="Fragile object"?"fragile-stage":""}`}><div className={`demo-object ${objectType==="Sphere"?"sphere":objectType==="Fragile object"?"fragile":objectType==="Textured object"?"textured":""}`}><span>{objectType==="Sphere"?"●":objectType==="Fragile object"?"◇":objectType==="Textured object"?"▦":"■"}</span></div><div className="sensor-wave wave-one"></div><div className="sensor-wave wave-two"></div><div className="sensor-readout">CONTACT<br/><b>{pressure}%</b></div></div>
            <div className="sensor-legend"><span><i className="legend-cyan"></i> Pressure</span><span><i className="legend-purple"></i> Texture</span><span><i className="legend-orange"></i> Slip signal</span></div>
            {analyzed?<div className="analysis-result"><div className="result-head"><span>SIMULATED CONTROLLER RESPONSE</span><b>✓ COMPLETE</b></div><h3>{response.title}</h3><p>{response.copy}</p><small>Object: {objectType} · Texture: {texture} · Pressure: {pressure}%</small></div>:<div className="result-placeholder"><span>✳</span><p>Configure the contact conditions, then select <b>Analyze tactile response</b> to see an illustrative controller response.</p></div>}
          </div>
        </div>
        <p className="disclaimer">Educational simulation only. Values and responses are illustrative, not readings from physical electronic skin sensors or predictions from a trained AI model.</p>
      </section>

      <section className="section edge-section">
        <SectionTitle eyebrow="04 / WHY EDGE AI?" title="Intelligence closer to the touch." body="The framework proposes processing tactile signals on-device instead of depending on a remote cloud round trip for each response."/>
        <div className="edge-comparison">
          <div className="edge-card cloud"><div className="edge-card-head"><span>OPTION A</span><b>REMOTE / CLOUD PATH</b></div><div className="flow-line"><span>Sensor</span><i>→</i><span>Network</span><i>→</i><span>Cloud</span><i>→</i><span>Robot</span></div><p>Remote processing can add communication delay to a contact-sensitive control loop.</p><div className="delay-meter"><span>Illustrative network delay</span><b>{networkDelay} ms</b></div></div>
          <div className="edge-card local"><div className="edge-card-head"><span>OPTION B</span><b>ON-DEVICE EDGE PATH</b></div><div className="flow-line"><span>Sensor</span><i>→</i><span className="edge-node">Edge AI</span><i>→</i><span>Robot</span></div><p>Local inference avoids the remote network round trip in this proposed architecture.</p><div className="delay-meter"><span>Illustrative local processing target</span><b>On-device</b></div></div>
        </div>
        <div className="network-control"><label htmlFor="delay">Explore a hypothetical remote network delay</label><input id="delay" type="range" min="20" max="500" step="10" value={networkDelay} onChange={e=>setNetworkDelay(+e.target.value)}/><b>{networkDelay} ms</b></div>
        <p className="disclaimer">The slider is an explanatory scenario, not a benchmark. No measured latency or speed-up is claimed for the proposed framework.</p>
      </section>

      <section className="section applications-section" id="applications">
        <SectionTitle eyebrow="05 / POTENTIAL APPLICATION AREAS" title="Where could tactile intelligence matter?" body="The following are potential application areas motivated by the framework, not validated deployments."/>
        <div className="application-grid">{applications.map(([n,title,desc,ico])=><article className="application-card" key={n}><div className="app-card-top"><span>{n} / POTENTIAL USE</span><b>{ico}</b></div><h3>{title}</h3><p>{desc}</p><span className="app-arrow">Explore possibility ↗</span></article>)}</div>
      </section>

      <section className="section future-section">
        <SectionTitle eyebrow="06 / BEYOND THE PROPOSAL" title="The next steps toward validation." body="The paper identifies future work needed to move from the proposed architecture toward a working, experimentally evaluated prototype."/>
        <div className="future-list">{["Fabricate a flexible e-skin sensor array with pressure, slip and texture channels.","Deploy the on-device inference pipeline on embedded edge hardware.","Collect and validate a labelled multimodal tactile dataset.","Evaluate closed-loop grasping on a physical robot against open-loop baselines.","Study cross-sensor generalization and vision–tactile fusion."].map((x,i)=><div className="future-item" key={x}><span>0{i+1}</span><p>{x}</p><b>FUTURE WORK</b></div>)}</div>
      </section>

      <section className="section about-section" id="about">
        <div className="about-panel"><div className="about-copy"><div className="eyebrow">07 / DEVELOPER PORTFOLIO</div><h2>Research curiosity.<br/><span>Built into experience.</span></h2><p>I'm Ragavi, an Artificial Intelligence and Data Science student interested in turning technical ideas into clear, interactive experiences. TOUCHAI is my personal website-development and research-communication portfolio project, inspired by the research paper identified below.</p><div className="skill-tags"><span>AI & Data Science</span><span>React</span><span>Interactive UI</span><span>Robotics concepts</span></div></div><div className="about-orb"><div className="orb-ring"></div><div className="orb-core">R<span>.</span></div><small>RAGAVI / DEVELOPER</small></div></div>
        <div className="publication"><div className="eyebrow">ORIGINAL RESEARCH PUBLICATION</div><h3>A Smart Electronic Skin and Edge AI Based Framework for Real Time Object Detection, Tactile Sensing, and Adaptive Robotic Manipulation</h3><p className="authors">Original paper authors: J. Sandhiya, Ragavi N. E., Vaishnavi N. and Sowmiya J.</p><p className="pub-note">This portfolio and website implementation are presented as Ragavi's individual development showcase. The original paper's authorship is retained accurately. Add the publication venue, DOI or PDF link here if and when confirmed and permitted for sharing.</p><div className="keyword-row"><span>Electronic Skin</span><span>Tactile Sensing</span><span>Edge AI</span><span>Robotic Manipulation</span><span>Slip Detection</span></div></div>
      </section>

      <section className="closing-cta"><div className="eyebrow">TOUCHAI / TACTILE INTELLIGENCE LAB</div><h2>Beyond seeing.<br/><span>Understanding touch.</span></h2><p>A research-inspired exploration of intelligent robotic interaction.</p><a href="#home" className="button primary">Back to top ↑</a></section>
    </main>

    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">T</span><span>TOUCH<span className="brand-light">AI</span><small>TACTILE INTELLIGENCE LAB</small></span></a><p>Research-inspired educational showcase · Personal development portfolio by Ragavi</p><a href="#research">Explore research ↑</a></footer>
  </div>;
}

export default App;
