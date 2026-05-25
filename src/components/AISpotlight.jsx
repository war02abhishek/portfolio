import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { config } from '../config/portfolio.config'

gsap.registerPlugin(ScrollTrigger)

export default function AISpotlight() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.spot-card',
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.7, stagger: 0.15, ease: 'power2.out',
          scrollTrigger: { trigger: '.spot-grid', start: 'top 82%', once: true } }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="spotlight" className="spotlight section" ref={ref}>
      <div className="container">
        <div className="section-head">
          <span className="section-label">My AI specialty</span>
          <h2 className="section-title">AI <span className="accent">Engineering</span></h2>
        </div>
        <div className="spot-grid">
          {config.aiSpotlight.map((item, i) => (
            <div key={i} className="spot-card glass-card">
              <div className="spot-emoji">{item.emoji}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <div className="arch-flow">
                {item.flow.map((step, j) => (
                  <span key={j}>
                    {step}
                    {j < item.flow.length - 1 && <i className="fas fa-long-arrow-alt-right" style={{ margin: '0 4px' }} />}
                  </span>
                ))}
              </div>
              <div className="spot-pills">
                {item.pills.map((p, j) => <span key={j}>{p}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
