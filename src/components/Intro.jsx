import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { config } from '../config/portfolio.config'

export default function Intro({ onDone }) {
  const introRef  = useRef(null)
  const headerRef = useRef(null)
  const lineRef   = useRef(null)
  const enterRef  = useRef(null)
  const tlRef     = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ onComplete: showEnter })
    tlRef.current = tl

    gsap.set(headerRef.current, { opacity: 0, y: -24 })
    gsap.set(enterRef.current,  { opacity: 0, y: 20 })

    tl.to(headerRef.current, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' })
    tl.to(lineRef.current,   { scaleY: 1, duration: 3.2, ease: 'none' }, 0.25)

    const offsets = [0.4, 1.05, 1.7, 2.35, 3.0]
    config.intro.milestones.forEach((m, i) => {
      const dot  = document.querySelector(`.id${i}`)
      const card = document.querySelector(`.ic${i}`)
      const xDir = m.side === 'left' ? -1 : 1
      tl.fromTo(dot,  { scale: 0 }, { scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, offsets[i])
      tl.fromTo(card, { opacity: 0, x: xDir * 40 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }, offsets[i] + 0.08)
    })

    function showEnter() {
      gsap.to(enterRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)' })
    }

    return () => tl.kill()
  }, [])

  function leave() {
    if (tlRef.current) tlRef.current.kill()
    gsap.to(introRef.current, {
      opacity: 0, duration: 0.6, ease: 'power2.inOut',
      onComplete: onDone,
    })
  }

  const { personal, intro } = config

  return (
    <div id="intro" ref={introRef}>
      <div className="i-orb io1" />
      <div className="i-orb io2" />
      <div className="i-orb io3" />

      <button className="i-skip" onClick={leave}>
        Skip <i className="fas fa-forward" />
      </button>

      <div className="i-header" ref={headerRef}>
        <div className="i-av">{personal.initials}</div>
        <h1 className="i-name">{personal.name}</h1>
        <p className="i-sub">{intro.subtitle}</p>
      </div>

      <div className="i-timeline">
        <div className="i-line" ref={lineRef} />
        <div className="i-nodes">
          {intro.milestones.map((m, i) => (
            <div className="i-row" key={i}>
              {m.side === 'left' ? (
                <>
                  <div className="i-side left">
                    <div className={`i-card glass-card ic${i}${m.isStar ? ' ic-star' : ''}`}>
                      <span className="i-yr">{m.year}</span>
                      <h3>{m.title}</h3>
                      <p dangerouslySetInnerHTML={{ __html: m.body }} />
                    </div>
                  </div>
                  <div className="i-mid">
                    <div className={`i-dot id${i}`} style={{ '--dc': m.color }}>
                      <div className="i-dr" style={{ '--dc': m.color }} />
                      {m.isPulse && <div className="i-pulse" style={{ '--dc': m.color }} />}
                    </div>
                  </div>
                  <div className="i-side right i-empty" />
                </>
              ) : (
                <>
                  <div className="i-side left i-empty" />
                  <div className="i-mid">
                    <div className={`i-dot id${i}`} style={{ '--dc': m.color }}>
                      <div className="i-dr" style={{ '--dc': m.color }} />
                    </div>
                  </div>
                  <div className="i-side right">
                    <div className={`i-card glass-card ic${i}`}>
                      <span className="i-yr">{m.year}</span>
                      <h3>{m.title}</h3>
                      <p dangerouslySetInnerHTML={{ __html: m.body }} />
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="i-enter" ref={enterRef}>
        <button className="i-enter-btn" onClick={leave}>
          <span>Enter Portfolio</span><i className="fas fa-arrow-right" />
        </button>
      </div>
    </div>
  )
}
