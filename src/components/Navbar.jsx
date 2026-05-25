import { useEffect, useRef, useState } from 'react'
import { config } from '../config/portfolio.config'

export default function Navbar() {
  const navRef  = useRef(null)
  const progRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')

  useEffect(() => {
    const nav      = navRef.current
    const prog     = progRef.current
    const sections = document.querySelectorAll('section[id]')

    const onScroll = () => {
      const sy = scrollY
      nav.classList.toggle('scrolled', sy > 50)
      const total = document.documentElement.scrollHeight - innerHeight
      prog.style.width = (sy / total * 100) + '%'
      sections.forEach(sec => {
        const top = sec.offsetTop - 110
        const bot = top + sec.offsetHeight
        if (sy >= top && sy < bot) setActiveHref('#' + sec.id)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const { personal, navLinks } = config

  return (
    <>
      <nav id="navbar" ref={navRef}>
        <div className="nav-inner">
          <a href="#home" className="nav-logo">
            {personal.initials}<span className="dot">.</span>
          </a>
          <ul className="nav-links">
            {navLinks.map(l => (
              <li key={l.href}>
                <a href={l.href} className={activeHref === l.href ? 'active' : ''}>{l.label}</a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${personal.email}`} className="nav-cta">Hire Me</a>
          <button className="hamburger" aria-label="Menu" onClick={() => setMenuOpen(true)}>
            <span /><span /><span />
          </button>
        </div>
        <div className="scroll-progress" ref={progRef} />
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)}>
          <i className="fas fa-times" />
        </button>
        <ul>
          {navLinks.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
