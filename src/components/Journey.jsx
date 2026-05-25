import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { config } from '../config/portfolio.config'

gsap.registerPlugin(ScrollTrigger)

export default function Journey() {
  const ref     = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(lineRef.current, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.jt-wrap', start: 'top 65%', end: 'bottom 55%', scrub: 1.2 },
      })

      document.querySelectorAll('.jt-item').forEach(item => {
        const dot  = item.querySelector('.jt-dot')
        const card = item.querySelector('.jt-card')
        const isLeft = item.classList.contains('jt-left')

        gsap.fromTo(dot,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(2.5)',
            scrollTrigger: { trigger: item, start: 'top 78%', once: true } }
        )
        gsap.fromTo(card,
          { opacity: 0, x: isLeft ? -50 : 50, y: 10 },
          { opacity: 1, x: 0, y: 0, duration: 0.75, delay: 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 78%', once: true } }
        )
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="journey" className="journey section" ref={ref}>
      <div className="container">
        <div className="section-head">
          <span className="section-label">My story</span>
          <h2 className="section-title">Career <span className="accent">Journey</span></h2>
        </div>
        <div className="jt-wrap">
          <div className="jt-line" ref={lineRef} />
          {config.journey.map((item, i) => (
            <div key={i} className={`jt-item jt-${item.side}`}>
              {item.side === 'left' ? (
                <>
                  <div className="jt-mid">
                    <div className="jt-dot" style={{ '--dc': item.color }}>
                      <div className="jt-ring" style={{ '--dc': item.color }} />
                    </div>
                  </div>
                  <div className={`jt-card glass-card${item.isNow ? ' jt-now' : ''}`}>
                    <div className="jt-top">
                      <span className="jt-year">{item.year}</span>
                      <span className={`jt-badge ${item.badgeType}`}>{item.badgeLabel}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="jt-org">{item.org}</p>
                    <p dangerouslySetInnerHTML={{ __html: item.body }} />
                    <div className="jt-chips">
                      {item.chips.map((c, j) => <span key={j}>{c}</span>)}
                    </div>
                    {item.isNow && <div className="jt-now-dot" />}
                  </div>
                  <div className="jt-spacer" />
                </>
              ) : (
                <>
                  <div className="jt-spacer" />
                  <div className="jt-mid">
                    <div className="jt-dot" style={{ '--dc': item.color }}>
                      <div className="jt-ring" style={{ '--dc': item.color }} />
                    </div>
                  </div>
                  <div className={`jt-card glass-card${item.isNow ? ' jt-now' : ''}`}>
                    <div className="jt-top">
                      <span className="jt-year">{item.year}</span>
                      <span className={`jt-badge ${item.badgeType}`}>{item.badgeLabel}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="jt-org">{item.org}</p>
                    <p dangerouslySetInnerHTML={{ __html: item.body }} />
                    <div className="jt-chips">
                      {item.chips.map((c, j) => <span key={j}>{c}</span>)}
                    </div>
                    {item.isNow && <div className="jt-now-dot" />}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
