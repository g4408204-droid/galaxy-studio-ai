import React, { useState } from 'react';
import { 
  Sparkles, LayoutDashboard, Image, Video, Presentation, Megaphone, 
  Aperture, Gamepad2, Settings, Bell, Search, Plus, ArrowUpRight, 
  WandSparkles, Zap, Crown, ChevronRight, CircleHelp, Menu, X
} from 'lucide-react';

const services = [
  { name: 'Image Creator', desc: 'Turn ideas into stunning visuals', icon: Image, tone: 'violet', tag: 'POPULAR' },
  { name: 'Video Generator', desc: 'Create videos from text or images', icon: Video, tone: 'blue', tag: 'AI VIDEO' },
  { name: 'Presentation Creator', desc: 'Build polished presentations', icon: Presentation, tone: 'gold', tag: 'PRODUCTIVITY' },
  { name: 'Ad Generator', desc: 'Create campaigns for your brand', icon: Megaphone, tone: 'pink', tag: 'MARKETING' },
  { name: 'Logo Generator', desc: 'Explore a visual identity', icon: Aperture, tone: 'cyan', tag: 'BRANDING' },
  { name: 'AI Game Generator', desc: 'Turn a concept into a game idea', icon: Gamepad2, tone: 'green', tag: 'ULTIMATE' }
];

export default function App() {
  const [active, setActive] = useState('Overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [notice, setNotice] = useState('');
  const nav = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Image Creator', icon: Image },
    { label: 'Video Generator', icon: Video },
    { label: 'Presentations', icon: Presentation },
    { label: 'Ad Studio', icon: Megaphone },
    { label: 'Logo Lab', icon: Aperture }
  ];
  const choose = (name) => { setActive(name); setMobileOpen(false); };
  const start = (name) => { setActive(name); setNotice(`${name} workspace selected. Connect an AI generation provider to enable live creation.`); };

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'show' : ''}`}>
      <div className="brand">
        <div className="brand-mark"><Sparkles size={22}/></div>
        <div><div className="brand-name">GALAXY <span>STUDIO</span></div><div className="brand-sub">AI CREATIVE UNIVERSE</div></div>
        <button className="close-menu" onClick={() => setMobileOpen(false)}><X size={19}/></button>
      </div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(item => <button key={item.label} className={`nav-item ${active === item.label ? 'active' : ''}`} onClick={() => choose(item.label)}><item.icon size={18}/><span>{item.label}</span>{active === item.label && <i/>}</button>)}</nav>
      <div className="sidebar-divider"/>
      <div className="workspace-label">YOUR SPACE</div>
      <button className="nav-item" onClick={() => setNotice('Your creations area will appear here when generation is connected.')}><WandSparkles size={18}/><span>My Creations</span></button>
      <button className="nav-item" onClick={() => setNotice('Community features are planned for a future release.')}><Sparkles size={18}/><span>Community</span></button>
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Need a hand?</b><p>Explore your creative tools and get started.</p><button onClick={() => setNotice('Help centre is coming soon.')}>Visit help centre <ArrowUpRight size={14}/></button></div>
        <button className="nav-item" onClick={() => setNotice('Settings will be available in a later release.')}><Settings size={18}/><span>Settings</span></button>
        <div className="profile"><div className="avatar">G</div><div><b>Galaxy Creator</b><small>Free account preview</small></div><span className="dots">•••</span></div>
      </div>
    </aside>

    {mobileOpen && <div className="scrim" onClick={() => setMobileOpen(false)}/>}
    <main className="main">
      <header className="topbar">
        <button className="mobile-menu" onClick={() => setMobileOpen(true)}><Menu/></button>
        <div className="crumb">Workspace <ChevronRight size={14}/> <b>{active}</b></div>
        <div className="top-actions"><div className="search"><Search size={16}/><input placeholder="Search tools..." /></div><button className="icon-button" onClick={() => setNotice('You are all caught up.')}><Bell size={18}/><i/></button><div className="credit-pill"><Zap size={15}/> <b>90</b><span>credits</span></div></div>
      </header>

      <div className="content">
        <section className="welcome">
          <div className="welcome-copy"><div className="eyebrow"><span/> YOUR CREATIVE UNIVERSE</div><h1>Make something<br/><em>extraordinary.</em></h1><p>Welcome to your creative command centre. Where your ideas find their universe.</p><div className="welcome-actions"><button className="primary" onClick={() => document.getElementById('tools')?.scrollIntoView({behavior:'smooth'})}><Sparkles size={17}/> Explore AI tools</button><button className="secondary" onClick={() => setNotice('Your creations will appear here after live generation is connected.')}>View creations <ArrowUpRight size={16}/></button></div></div>
          <div className="orbit-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="planet"><div className="planet-glow"/></div><div className="spark s1">✦</div><div className="spark s2">✧</div><div className="spark s3">✦</div><div className="mini-planet"/></div>
          <div className="hero-foot"><span>✧</span> IDEAS HAVE NO BOUNDARIES <span className="hero-line"/></div>
        </section>

        <section className="stats">
          <div className="stat"><div className="stat-icon purple"><Zap size={18}/></div><div><small>AVAILABLE CREDITS</small><b>90 <span>credits</span></b><p>Welcome credit proposal</p></div></div>
          <div className="stat"><div className="stat-icon blue"><WandSparkles size={18}/></div><div><small>CREATIVE TOOLS</small><b>06 <span>tools</span></b><p>Your studio toolkit</p></div></div>
          <div className="stat"><div className="stat-icon gold"><Crown size={18}/></div><div><small>YOUR MEMBERSHIP</small><b>Explore <span>plans</span></b><p>One-time packages</p></div></div>
        </section>

        <section className="section-heading" id="tools"><div><div className="eyebrow">THE TOOLKIT</div><h2>What will you create today?</h2><p>Choose a studio and bring your next idea to life.</p></div><button className="text-link" onClick={() => setNotice('Showing all currently listed tools.')}>Explore all tools <ArrowUpRight size={15}/></button></section>
        <section className="tool-grid">{services.map((s, i) => <article className="tool-card" key={s.name}><div className={`tool-icon ${s.tone}`}><s.icon size={22}/></div><div className="tool-tag">{s.tag}</div><h3>{s.name}</h3><p>{s.desc}</p><button onClick={() => start(s.name)}>Open studio <ArrowUpRight size={15}/></button><div className="card-number">0{i+1}</div></article>)}</section>

        <section className="bottom-grid"><div className="model-panel"><div className="panel-title"><div><div className="eyebrow">SMART CONTROL</div><h2>Choose your AI mode</h2></div><span className="coming">COMING ONLINE</span></div><div className="mode-row"><div className="mode-symbol"><Sparkles size={20}/></div><div><b>Auto AI</b><p>Let the studio select a suitable available model.</p></div><span className="mode-status">Planned</span></div><div className="mode-row"><div className="mode-symbol manual"><Settings size={20}/></div><div><b>Manual Selection</b><p>Choose from available models and quality levels.</p></div><span className="mode-status">Planned</span></div><p className="fineprint">Higher-capability models are intended to use more credits.</p></div>
          <div className="plans-panel"><div className="eyebrow">FIND YOUR POWER</div><h2>Go further with Galaxy.</h2><p>Choose a one-time package when plans are activated.</p><div className="plan-list"><div><span>PRO</span><b>$5</b></div><div><span>PREMIUM</span><b>$15</b></div><div className="ultimate"><span><Crown size={13}/> ULTIMATE</span><b>$50</b></div></div><small>One-time purchase · Package details coming soon</small></div></section>
        <footer><div className="footer-brand"><Sparkles size={16}/> GALAXY STUDIO AI</div><span>CREATE BEYOND LIMITS.</span><span>© 2026 Galaxy Studio AI</span></footer>
      </div>
    </main>
    {notice && <div className="toast" role="status"><span>{notice}</span><button onClick={() => setNotice('')}>✕</button></div>}
  </div>;
}
