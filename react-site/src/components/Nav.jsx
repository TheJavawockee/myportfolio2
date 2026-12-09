import { useState } from 'react'

const links = [['Home', '/'], ['Projects', '/#projects'], ['Games', '/#games'], ['Gallery', '/#gallery'], ['About', '/#about'], ['Store orders', '/order.html']]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return <header className="nav-wrap">
    <div className="nav-bar">
      <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="The Javawockee home"><span className="brand-mark">J<span>.</span></span><span className="brand-name">THE <strong>JAVAWOCKEE</strong></span></a>
      <button className="nav-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}><span /><span /><span /></button>
      <nav className={`nav${open ? ' open' : ''}`} id="site-nav" aria-label="Main navigation">{links.map(([name, href]) => <a href={href} key={name} onClick={() => setOpen(false)}>{name}</a>)}<a className="nav-contact" href="#feedback" onClick={() => setOpen(false)}>Say hello <span aria-hidden="true">↗</span></a></nav>
    </div>
  </header>
}
