import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { config } from '../config/portfolio.config'

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.skill-cat',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: '.skills-grid', start: 'top 82%', once: true } }
      )
      gsap.fromTo('.tag',
        { opacity: 0, scale: 0.75 },
        { opacity: 1, scale: 1, duration: 0.35, stagger: 0.025, ease: 'back.out(1.6)',
          scrollTrigger: { trigger: '.skills-grid', start: 'top 78%', once: true } }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" className="skills section" ref={ref}>
      <div className="container">
        <div className="section-head">
          <span className="section-label">What I work with</span>
          <h2 className="section-title">Skills & <span className="accent">Technologies</span></h2>
        </div>
        <div className="skills-grid">
          {config.skills.map((cat, i) => (
            <div className="skill-cat" key={i}>
              <h3><i className={cat.icon} /> {cat.title}</h3>
              <div className="tags">
                {cat.tags.map((tag, j) => (
                  <span key={j} className={`tag ${cat.type}`}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
