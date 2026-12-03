import { useRef } from 'react'
import { gsap, useGSAP, useMotion, finePointer } from '../motion/MotionContext'

const HOVERABLE = '[data-cursor],a,button'

/** Custom dot + ring cursor and a soft glow that trails the pointer. Pointer devices only. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLDivElement>(null)
  const { motionOn } = useMotion()

  useGSAP(() => {
    if (!motionOn || !finePointer() || !dot.current || !ring.current || !glow.current) return
    const label = ring.current.querySelector('span')!
    const q = (el: Element, p: string, duration: number) => gsap.quickTo(el, p, { duration, ease: 'power3' })
    const dx = q(dot.current, 'x', 0.1), dy = q(dot.current, 'y', 0.1)
    const rx = q(ring.current, 'x', 0.35), ry = q(ring.current, 'y', 0.35)
    const gx = q(glow.current, 'x', 0.9), gy = q(glow.current, 'y', 0.9)
    let seen = false
    const move = (e: MouseEvent) => {
      if (!seen) { seen = true; gsap.to(glow.current, { opacity: 1, duration: 0.6 }) }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); gx(e.clientX); gy(e.clientY)
    }
    const over = (e: MouseEvent) => {
      const t = (e.target as Element).closest<HTMLElement>(HOVERABLE)
      if (!t) return
      const l = t.dataset.cursor ?? ''
      label.textContent = l
      gsap.to(ring.current, { scale: l ? 1.9 : 1.4, backgroundColor: l ? 'rgba(45,79,214,1)' : 'rgba(45,79,214,0)', duration: 0.25 })
    }
    const out = (e: MouseEvent) => {
      if (!(e.target as Element).closest(HOVERABLE)) return
      label.textContent = ''
      gsap.to(ring.current, { scale: 1, backgroundColor: 'rgba(45,79,214,0)', duration: 0.25 })
    }
    document.documentElement.classList.add('custom-cursor')
    addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    return () => { document.documentElement.classList.remove('custom-cursor'); removeEventListener('mousemove', move); document.removeEventListener('mouseover', over); document.removeEventListener('mouseout', out) }
  }, { dependencies: [motionOn], revertOnUpdate: true })

  return (
    <>
      <div className="glow" ref={glow} aria-hidden="true" />
      <div className="cur" ref={dot} aria-hidden="true" />
      <div className="cring" ref={ring} aria-hidden="true"><span /></div>
    </>
  )
}
