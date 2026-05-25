import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { config } from '../config/portfolio.config'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const ref = useRef(null)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(['.contact-left', '.contact-form'],
        { opacity: 0, y: 48 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.contact-grid', start: 'top 86%', once: true } }
      )
      gsap.fromTo('.clink',
        { opacity: 0, x: -24 },
        { opacity: 1, x: 0, duration: 0.5, stagger: 0.12, ease: 'power2.out',
          scrollTrigger: { trigger: '.contact-links', start: 'top 84%', once: true } }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
    setTimeout(() => { setSent(false); e.target.reset() }, 3200)
  }

  const { personal } = config

  return (
    <section id="contact" className="contact section" ref={ref}>
      <div className="container">
        <div className="section-head">
          <span className="section-label">Let's work together</span>
          <h2 className="section-title">Get In <span className="accent">Touch</span></h2>
        </div>
        <div className="contact-grid">
          <div className="contact-left">
            <p className="contact-desc">
              Whether you have a project in mind, want to collaborate, or just want to say hi — my inbox is always open!
            </p>
            <div className="contact-links">
              <a href={`mailto:${personal.email}`} className="clink">
                <div className="clink-icon"><i className="fas fa-envelope" /></div>
                <div>
                  <span className="clink-label">Email</span>
                  <span className="clink-val">{personal.email}</span>
                </div>
              </a>
              <a href={personal.github} target="_blank" rel="noreferrer" className="clink">
                <div className="clink-icon"><i className="fab fa-github" /></div>
                <div>
                  <span className="clink-label">GitHub</span>
                  <span className="clink-val">{personal.githubHandle}</span>
                </div>
              </a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="clink">
                <div className="clink-icon"><i className="fab fa-linkedin" /></div>
                <div>
                  <span className="clink-label">LinkedIn</span>
                  <span className="clink-val">{personal.linkedinHandle}</span>
                </div>
              </a>
            </div>
          </div>

          <form className="contact-form glass-card" onSubmit={handleSubmit}>
            <div className="form-field">
              <input type="text" id="fname" placeholder=" " required />
              <label htmlFor="fname">Your Name</label>
            </div>
            <div className="form-field">
              <input type="email" id="femail" placeholder=" " required />
              <label htmlFor="femail">Email Address</label>
            </div>
            <div className="form-field">
              <textarea id="fmsg" rows="5" placeholder=" " required />
              <label htmlFor="fmsg">Your Message</label>
            </div>
            <button
              type="submit"
              className="btn-primary"
              style={sent ? { background: 'linear-gradient(135deg,#10b981,#059669)' } : {}}
            >
              {sent
                ? <><i className="fas fa-check" /><span>Message Sent!</span></>
                : <><span>Send Message</span><i className="fas fa-paper-plane" /></>
              }
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
