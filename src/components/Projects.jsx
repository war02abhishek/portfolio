import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { config } from '../config/portfolio.config'

gsap.registerPlugin(ScrollTrigger)

function useTilt(containerRef) {
  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll('.proj-card')
    if (!cards) return

    const handlers = Array.from(cards).map(card => {
      const glow = card.dataset.glow || '#6366f1'

      const onEnter = () => { card.style.transition = 'transform 0.08s ease,box-shadow 0.2s ease,border-color 0.2s ease' }
      const onMove  = e => {
        const r = card.getBoundingClientRect()
        const x = e.clientX - r.left, y = e.clientY - r.top
        const rx = -((y - r.height/2) / (r.height/2)) * 11
        const ry =  ((x - r.width/2)  / (r.width/2))  * 11
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(12px)`
        card.style.borderColor = glow + '50'
        card.style.boxShadow = `0 28px 70px rgba(0,0,0,0.5),0 0 40px ${glow}22`
        card.style.setProperty('--mouse-x', x + 'px')
        card.style.setProperty('--mouse-y', y + 'px')
      }
      const onLeave = () => {
        card.style.transition = 'transform 0.5s ease,box-shadow 0.5s ease,border-color 0.5s ease'
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)'
        card.style.borderColor = ''; card.style.boxShadow = ''
      }

      card.addEventListener('mouseenter', onEnter)
      card.addEventListener('mousemove', onMove)
      card.addEventListener('mouseleave', onLeave)
      return { card, onEnter, onMove, onLeave }
    })

    return () => handlers.forEach(({ card, onEnter, onMove, onLeave }) => {
      card.removeEventListener('mouseenter', onEnter)
      card.removeEventListener('mousemove', onMove)
      card.removeEventListener('mouseleave', onLeave)
    })
  }, [])
}

export default function Projects() {
  const ref = useRef(null)
  useTilt(ref)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.proj-card',
        { opacity: 0, y: 56, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.1, ease: 'back.out(1.2)',
          scrollTrigger: { trigger: '.proj-grid', start: 'top 82%', once: true } }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  const { starProject, projects, personal } = config

  return (
    <section id="projects" className="projects section" ref={ref}>
      <div className="container">
        <div className="section-head">
          <span className="section-label">What I've built</span>
          <h2 className="section-title">Featured <span className="accent">Projects</span></h2>
        </div>

        {/* Star project */}
        <div className="fp-wrap">
          <div className="fp-tag"><i className="fas fa-star" /> Star Project</div>
          <div className="fp-inner glass-card">
            <div className="fp-left">
              <span className={`proj-badge ${starProject.labelType}`} style={{ marginBottom:'16px', display:'inline-flex' }}>
                {starProject.label}
              </span>
              <h3>{starProject.title}</h3>
              <p dangerouslySetInnerHTML={{ __html: starProject.description }} />
              <div className="fp-stack">
                {starProject.stack.map((s, i) => <span key={i}>{s}</span>)}
              </div>
              <a href={starProject.github} target="_blank" rel="noreferrer" className="btn-primary fp-btn">
                <i className="fab fa-github" /><span>View on GitHub</span>
              </a>
            </div>
            <div className="fp-arch">
              <p className="fp-arch-title">Architecture</p>
              <div className="fp-diagram">
                <div className="fp-gateway">
                  {starProject.architecture.gateway.label}
                  <span>{starProject.architecture.gateway.sub}</span>
                </div>
                <div className="fp-services">
                  {starProject.architecture.services.map((svc, i) => (
                    <div key={i} className="fp-svc" style={{ '--sc': svc.color }}>
                      {svc.icon} {svc.label}<span>{svc.sub}</span>
                    </div>
                  ))}
                </div>
                <div className="fp-infra-row">
                  {starProject.architecture.infra.map((s, i) => <span key={i}>{s}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project grid */}
        <div className="proj-grid">
          {projects.map((p, i) => (
            <div key={i} className="proj-card" data-glow={p.glow}>
              <div className="proj-links">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <i className="fab fa-github" />
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" aria-label="Live">
                    <i className="fas fa-external-link-alt" />
                  </a>
                )}
              </div>
              <div className="proj-icon" style={{ background: `linear-gradient(135deg,${p.iconColor},${p.iconColor}aa)` }}>
                <i className={p.icon} />
              </div>
              <span className={`proj-badge ${p.badgeType}`}>{p.badge}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="proj-stack">
                {p.stack.map((s, j) => <span key={j}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>

        <div className="view-all">
          <a href={personal.github} target="_blank" rel="noreferrer" className="btn-primary">
            <i className="fab fa-github" />
            <span>View All {personal.totalRepos}+ Projects on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  )
}
