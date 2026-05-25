import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return
    if ('ontouchstart' in window) { dot.style.display = ring.style.display = 'none'; return }

    let rx = 0, ry = 0, dx = 0, dy = 0

    const onMove = e => {
      dx = e.clientX; dy = e.clientY
      dot.style.left = (dx - 4) + 'px'
      dot.style.top  = (dy - 4) + 'px'
    }
    document.addEventListener('mousemove', onMove)

    let raf
    const trackRing = () => {
      rx += (dx - rx) * 0.13
      ry += (dy - ry) * 0.13
      ring.style.left = (rx - 17) + 'px'
      ring.style.top  = (ry - 17) + 'px'
      raf = requestAnimationFrame(trackRing)
    }
    trackRing()

    const targets = document.querySelectorAll('a, button, .proj-card, .tag, .stat-box')
    const enter = () => {
      ring.style.width = ring.style.height = '54px'
      ring.style.borderColor = 'rgba(99,102,241,0.65)'
      dot.style.transform = 'scale(1.6)'
    }
    const leave = () => {
      ring.style.width = ring.style.height = '34px'
      ring.style.borderColor = 'rgba(99,102,241,0.45)'
      dot.style.transform = 'scale(1)'
    }
    targets.forEach(el => { el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave) })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      targets.forEach(el => { el.removeEventListener('mouseenter', enter); el.removeEventListener('mouseleave', leave) })
    }
  }, [])

  return (
    <>
      <div className="cursor-dot"  ref={dotRef}  />
      <div className="cursor-ring" ref={ringRef} />
    </>
  )
}
