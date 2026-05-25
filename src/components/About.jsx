import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { config } from '../config/portfolio.config'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(['.about-card', '.about-right'],
        { opacity: 0, y: 48 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.about-grid', start: 'top 86%', once: true } }
      )
      gsap.fromTo('.stat-box',
        { scale: 0.8 },
        { scale: 1, duration: 0.5, stagger: 0.08, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: '.stats-row', start: 'top 90%', once: true } }
      )

      // counter animation
      document.querySelectorAll('.stat-n').forEach(el => {
        const target = parseInt(el.dataset.target, 10)
        let current = 0; const steps = 80
        el.textContent = '0'
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            const iv = setInterval(() => {
              current++
              el.textContent = Math.round((current / steps) * target)
              if (current >= steps) { clearInterval(iv); el.textContent = target }
            }, 20)
          },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const { personal, bio } = config

  return (
    <section id="about" className="about section" ref={sectionRef}>
      <div className="container">
        <div className="section-head">
          <span className="section-label">Get to know me</span>
          <h2 className="section-title">About <span className="accent">Me</span></h2>
        </div>
        <div className="about-grid">
          <div className="about-card glass-card">
            <div className="av-box">
              <div className="av-img">
                <img src={personal.photoUrl} alt={personal.name} />
                <div className="av-glow" />
              </div>
            </div>
            <div className="about-meta">
              <div className="meta-row"><i className="fas fa-map-marker-alt" /><span>{personal.location}</span></div>
              <div className="meta-row"><i className="fas fa-envelope" /><span>{personal.email}</span></div>
              <div className="meta-row"><i className="fab fa-github" /><span>{personal.githubHandle}</span></div>
              <div className="meta-row"><i className="fab fa-linkedin" /><span>{personal.linkedinHandle}</span></div>
            </div>
            <a href={personal.linkedin} target="_blank" rel="noreferrer"
              className="btn-primary" style={{ width:'100%', justifyContent:'center', marginTop:'20px' }}>
              <i className="fab fa-linkedin" /><span>View LinkedIn</span>
            </a>
          </div>

          <div className="about-right">
            {bio.map((p, i) => (
              <p key={i} className="bio" dangerouslySetInnerHTML={{ __html: p }} />
            ))}
            <div className="stats-row">
              <div className="stat-box">
                <span className="stat-n" data-target={personal.totalRepos}>0</span>
                <span className="stat-l">GitHub Repos</span>
              </div>
              <div className="stat-box">
                <span className="stat-n" data-target={personal.yearsCoding}>0</span>
                <span className="stat-l">Years Coding</span>
              </div>
              <div className="stat-box">
                <span className="stat-n" data-target={personal.projectsBuilt}>0</span>
                <span className="stat-l">Projects Built</span>
              </div>
              <div className="stat-box">
                <span className="stat-n" data-target={personal.technologiesCount}>0</span>
                <span className="stat-l">Technologies</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
