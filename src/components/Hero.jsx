import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Typed from 'typed.js'
import * as THREE from 'three'
import { config } from '../config/portfolio.config'

export default function Hero() {
  const canvasRef = useRef(null)
  const typedRef  = useRef(null)

  /* ── Three.js particle canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current
    const W = window.innerWidth, H = window.innerHeight

    const scene    = new THREE.Scene()
    const camera   = new THREE.PerspectiveCamera(70, W / H, 0.1, 1000)
    camera.position.z = 55

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)

    const COUNT = 130
    const pos   = new Float32Array(COUNT * 3)
    const vel   = []
    for (let i = 0; i < COUNT; i++) {
      pos[i*3]   = (Math.random() - 0.5) * 130
      pos[i*3+1] = (Math.random() - 0.5) * 80
      pos[i*3+2] = (Math.random() - 0.5) * 60
      vel.push({ x: (Math.random()-0.5)*0.022, y: (Math.random()-0.5)*0.018, z: (Math.random()-0.5)*0.010 })
    }

    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const pMat = new THREE.PointsMaterial({ size: 1.4, color: 0x6366f1, transparent: true, opacity: 0.75, sizeAttenuation: true })
    const points = new THREE.Points(pGeo, pMat)
    scene.add(points)

    const lMat = new THREE.LineBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.12 })
    let lines

    function buildLines() {
      const lpos = []
      const p = points.geometry.attributes.position.array
      for (let i = 0; i < COUNT; i++) {
        for (let j = i + 1; j < COUNT; j++) {
          const dx = p[i*3]-p[j*3], dy = p[i*3+1]-p[j*3+1], dz = p[i*3+2]-p[j*3+2]
          if (dx*dx + dy*dy + dz*dz < 625) lpos.push(p[i*3],p[i*3+1],p[i*3+2],p[j*3],p[j*3+1],p[j*3+2])
        }
      }
      if (lines) scene.remove(lines)
      if (!lpos.length) return
      const lg = new THREE.BufferGeometry()
      lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lpos), 3))
      lines = new THREE.LineSegments(lg, lMat)
      scene.add(lines)
    }

    let mx = 0, my = 0
    const onMove = e => { mx = (e.clientX/innerWidth-0.5)*2; my = (e.clientY/innerHeight-0.5)*2 }
    window.addEventListener('mousemove', onMove)

    let frame = 0, rafId
    const tick = () => {
      rafId = requestAnimationFrame(tick)
      frame++
      const p = points.geometry.attributes.position.array
      for (let i = 0; i < COUNT; i++) {
        p[i*3]   += vel[i].x; p[i*3+1] += vel[i].y; p[i*3+2] += vel[i].z
        if (Math.abs(p[i*3])   > 65) vel[i].x *= -1
        if (Math.abs(p[i*3+1]) > 40) vel[i].y *= -1
        if (Math.abs(p[i*3+2]) > 30) vel[i].z *= -1
      }
      points.geometry.attributes.position.needsUpdate = true
      if (frame % 3 === 0) buildLines()
      camera.position.x += (mx*10 - camera.position.x)*0.02
      camera.position.y += (-my*5  - camera.position.y)*0.02
      camera.lookAt(scene.position)
      points.rotation.y += 0.0004
      renderer.render(scene, camera)
    }
    tick()

    const onResize = () => {
      renderer.setSize(innerWidth, innerHeight)
      camera.aspect = innerWidth / innerHeight
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
    }
  }, [])

  /* ── Typed.js ── */
  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: config.typedStrings,
      typeSpeed: 58, backSpeed: 32, backDelay: 1800, loop: true, cursorChar: '|',
    })
    return () => typed.destroy()
  }, [])

  /* ── GSAP entrance ── */
  useEffect(() => {
    const d = { ease: 'power3.out' }
    gsap.fromTo('.hero-greeting', { opacity:0, y:30 }, { opacity:1, y:0, duration:0.7, delay:0.05, ...d })
    gsap.fromTo('.hero-name',    { opacity:0, y:40 }, { opacity:1, y:0, duration:0.80, delay:0.22, ...d })
    gsap.fromTo('.hero-role',    { opacity:0, y:30 }, { opacity:1, y:0, duration:0.70, delay:0.40, ...d })
    gsap.fromTo('.hero-desc',    { opacity:0, y:28 }, { opacity:1, y:0, duration:0.70, delay:0.55, ...d })
    gsap.fromTo('.hero-ctas',    { opacity:0, y:26 }, { opacity:1, y:0, duration:0.70, delay:0.70, ...d })
    gsap.fromTo('.hero-socials', { opacity:0, y:20 }, { opacity:1, y:0, duration:0.65, delay:0.84, ...d })
    gsap.fromTo('.hero-visual',  { opacity:0, scale:0.82 }, { opacity:1, scale:1, duration:1.0, delay:0.28, ease:'back.out(1.25)' })
  }, [])

  const { personal, orbitBadges } = config

  return (
    <section id="home" className="hero">
      <canvas id="heroCanvas" ref={canvasRef} />
      <div className="hero-orb orb1" />
      <div className="hero-orb orb2" />
      <div className="hero-orb orb3" />

      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-greeting">
            <span className="wave">👋</span>
            <span>{personal.greeting}</span>
          </div>
          <h1 className="hero-name">
            {personal.name.split(' ')[0]}<br />
            <span className="name-grad">{personal.name.split(' ')[1]}</span>
          </h1>
          <div className="hero-role">
            <span className="role-pre">I build </span>
            <span ref={typedRef} id="typed" />
          </div>
          <p className="hero-desc">{personal.description}</p>
          <div className="hero-ctas">
            <a href="#projects" className="btn-primary">
              <span>View Projects</span><i className="fas fa-arrow-right" />
            </a>
            <a href={personal.github} target="_blank" rel="noreferrer" className="btn-secondary">
              <i className="fab fa-github" /><span>GitHub</span>
            </a>
          </div>
          <div className="hero-socials">
            <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <i className="fab fa-github" />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin" />
            </a>
            <a href={`mailto:${personal.email}`} aria-label="Email">
              <i className="fas fa-envelope" />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit-wrap">
            <div className="av-ring r1" />
            <div className="av-ring r2" />
            <div className="av-ring r3" />
            <div className="av-center">
              <img src={personal.photoUrl} alt={personal.name} />
            </div>
            {orbitBadges.map((b, i) => (
              <div className={`ob ob${i}`} key={i}>
                {b.icon ? <i className={b.icon} /> : <span>{b.label}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="scroll-hint">
        <div className="mouse-icon"><div className="mouse-wheel" /></div>
        <span>Scroll</span>
      </div>
    </section>
  )
}
