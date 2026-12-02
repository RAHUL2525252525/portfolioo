import { useState, useEffect, useRef } from 'react'

const LAYERS = [
  { id: 'A-WALL', t: 'Architecture', c: '#e6edf3', d: 'M30 30H570V370H30Z M30 210H310V370 M310 210V30 M440 30V130H570 M310 120H360' },
  { id: 'M-HVAC', t: 'HVAC', c: '#22c8f0', d: 'M60 60H280V100H60Z M170 100V170 M110 170H230 M340 60H420 M380 60V110' },
  { id: 'P-PLMB', t: 'Plumbing', c: '#35d07f', d: 'M470 160V340 M470 220H540 M470 300H540 M340 160H470' },
  { id: 'E-POWR', t: 'Electrical', c: '#ffb020', d: 'M60 330H280 M60 290V330 M170 290V330 M280 290V330 M340 240H540 M340 270H540 M200 100V210' },
]
const types = [
  ['Floor plans', 'Civil and construction 2D drawings, revised for site changes and consultant comments.', 'M5 5H55V45H5Z M5 25H30V45 M30 25V5'],
  ['HVAC layouts', 'Duct and equipment layouts inside MEP coordination drawings.', 'M5 10H55V22H5Z M20 22V45 M40 22V45'],
  ['Plumbing layouts', 'Plumbing runs coordinated with architecture and structure.', 'M10 5V40H50 M10 22H35'],
  ['Electrical layouts', 'Electrical layouts prepared as DWG for site teams.', 'M5 40H55 M15 40V15 M30 40V15 M45 40V15 M5 15H55'],
  ['Structural details', 'Basic structural design and detailing support.', 'M10 40V10H50V40 M10 25H50 M30 10V40'],
  ['Coordination sets', 'Architectural, structural and MEP drawings overlaid to remove clashes.', 'M5 5H45V35H5Z M15 15H55V45H15Z'],
]
const jobs = [
  { role: 'AutoCAD Draftsman (MEP, HVAC, Architecture)', org: 'Densol Pvt Ltd', when: 'Sep 2025 – Present', pts: ['Prepare MEP coordination drawings (DWG) covering electrical, plumbing and HVAC layouts.', 'Coordinate architectural, structural and MEP drawings for clash-free execution.'] },
  { role: 'AutoCAD Draftsman / Civil Engineer', org: 'Dashami Associates and Construction', when: 'Jun 2022 – Jul 2025', pts: ['Prepared detailed 2D drawings for civil and construction projects.', 'Assisted with basic structural design and detailing.', 'Updated drawings for site changes and consultant feedback.', 'Worked with site engineers and MEP teams; kept drawing records and revisions.'] },
]
const skills = ['AutoCAD 2D', 'MEP Coordination', 'HVAC Drafting', 'Architectural Coordination', 'Structural Detailing', 'Drawing Documentation', 'SketchUp (basic)', 'MS Office']
const edu = [['B.E. Civil Engineering', 'Jnanavikas Institute of Technology', '2019', 'CGPA 7.0'], ['Diploma in Civil Engineering', 'Government Polytechnic, Ramanagara', '2016', '60%'], ['SSLC', 'G.G.J.C, Channapatna', '2013', '75.08%']]
const nav = ['drawings', 'experience', 'skills', 'education', 'contact']

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: .12 })
    document.querySelectorAll('.rv').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Tilt({ children, className = '' }) {
  const ref = useRef()
  const move = e => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5
    ref.current.style.transform = `perspective(800px) rotateX(${-y * 14}deg) rotateY(${x * 14}deg) translateZ(10px)`
  }
  const leave = () => (ref.current.style.transform = '')
  return <div ref={ref} className={'tilt ' + className} onMouseMove={move} onMouseLeave={leave}>{children}</div>
}

function Stage() {
  const [r, setR] = useState({ x: 0, y: 0 })
  const [spread, setSpread] = useState(true)
  const move = e => {
    const b = e.currentTarget.getBoundingClientRect()
    setR({ x: ((e.clientY - b.top) / b.height - .5) * -20, y: ((e.clientX - b.left) / b.width - .5) * 30 })
  }
  return (
    <div className="stage" onMouseMove={move} onMouseLeave={() => setR({ x: 0, y: 0 })}>
      <div className="scene" style={{ '--rx': r.x + 'deg', '--ry': r.y + 'deg', '--gap': spread ? '70px' : '14px' }}>
        {LAYERS.map((l, i) => (
          <div key={l.id} className="plane" style={{ '--i': i, '--c': l.c }}>
            <svg viewBox="0 0 600 400" aria-hidden="true"><path d={l.d} fill="none" stroke={l.c} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span className="tag">{l.id}</span>
          </div>
        ))}
      </div>
      <button className="btn spread" onClick={() => setSpread(!spread)}>{spread ? 'Stack layers' : 'Explode layers'}</button>
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  useReveal()
  return (
    <>
      <div className="glow g1" /><div className="glow g2" />
      <nav className="nav">
        <a href="#top" className="brand">STT</a>
        <ul className={open ? 'open' : ''}>{nav.map(n => <li key={n}><a href={'#' + n} onClick={() => setOpen(false)}>{n}</a></li>)}</ul>
        <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </nav>

      <header className="hero" id="top">
        <div className="hero-copy">
          <p className="role">AutoCAD Draftsman · Civil Engineer · Bengaluru</p>
          <h1>Shwetha<br />T T</h1>
          <p className="lead">I draft electrical, plumbing and HVAC layouts and coordinate them with architecture and structure, so services fit before work starts on site.</p>
          <div className="cta"><a className="btn solid" href="#contact">Hire me</a><a className="btn" href="#experience">View experience</a></div>
          <dl className="facts"><div><dt>Experience</dt><dd>3+ years</dd></div><div><dt>Focus</dt><dd>MEP, HVAC</dd></div><div><dt>Now at</dt><dd>Densol Pvt Ltd</dd></div></dl>
        </div>
        <Stage />
      </header>

      <main>
        <section id="drawings" className="sec rv"><h2>Drawings I produce</h2><p className="sub">Move your cursor over a card.</p>
          <div className="grid">{types.map(([t, d, p]) => (
            <Tilt key={t}><svg viewBox="0 0 60 50" aria-hidden="true"><path d={p} fill="none" strokeWidth="1.8" /></svg><h3>{t}</h3><p>{d}</p></Tilt>))}
          </div>
        </section>

        <section id="experience" className="sec rv"><h2>Experience</h2>
          <ol className="tl">{jobs.map(j => <li key={j.org}><Tilt className="job"><span className="when">{j.when}</span><h3>{j.role}</h3><p className="org">{j.org}</p><ul>{j.pts.map(p => <li key={p}>{p}</li>)}</ul></Tilt></li>)}</ol>
        </section>

        <section id="skills" className="sec rv"><h2>Skills</h2>
          <div className="chips">{skills.map((s, i) => <span key={s} style={{ '--d': i * .4 + 's' }}>{s}</span>)}</div>
        </section>

        <section id="education" className="sec rv"><h2>Education</h2>
          <div className="grid g3">{edu.map(([d, s, y, g]) => <Tilt key={d}><span className="when">{y}</span><h3>{d}</h3><p>{s}</p><p className="g">{g}</p></Tilt>)}</div>
        </section>

        <section id="contact" className="sec rv"><Tilt className="contact"><h2>Let’s coordinate your next project</h2><p className="sub">Kengeri, Bengaluru South, Karnataka – 560060</p>
          <div className="cta"><a className="btn solid" href="mailto:shwethahegde005@gmail.com">shwethahegde005@gmail.com</a><a className="btn" href="tel:+919591894317">+91 95918 94317</a></div></Tilt>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} Shwetha T T</footer>
    </>
  )
}