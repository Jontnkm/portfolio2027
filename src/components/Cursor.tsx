import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, useGSAP, useMotion, finePointer } from '../motion/MotionContext'

const HOVERABLE = '[data-cursor],a,button'

/** Custom dot + ring cursor and a soft glow that trails the pointer. Pointer devices only. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLDivElement>(null)
  const { motionOn } = useMotion()
  const { pathname } = useLocation()
  const resetHover = useRef<() => void>(() => {})

  useGSAP(() => {
    if (!motionOn || !finePointer() || !dot.current || !ring.current || !glow.current) return
    const label = ring.current.querySelector('span')!
    const q = (el: Element, p: string, duration: number) => gsap.quickTo(el, p, { duration, ease: 'power3' })
    const dx = q(dot.current, 'x', 0.1), dy = q(dot.current, 'y', 0.1)
    const rx = q(ring.current, 'x', 0.35), ry = q(ring.current, 'y', 0.35)
    const gx = q(glow.current, 'x', 0.9), gy = q(glow.current, 'y', 0.9)
    let seen = false
    // The ring follows whatever hoverable element is under the pointer right now.
    // Checked on every move (not mouseover/mouseout), so a link that disappears on
    // navigation can't leave its label ("보기") stuck on the next page.
    let current: Element | null = null
    const setHover = (t: HTMLElement | null) => {
      if (t === current) return
      current = t
      const l = t?.dataset.cursor ?? ''
      label.textContent = l
      gsap.to(ring.current, { scale: t ? (l ? 1.9 : 1.4) : 1, backgroundColor: l ? 'rgba(45,79,214,1)' : 'rgba(45,79,214,0)', duration: 0.25, overwrite: 'auto' })
    }
    const move = (e: MouseEvent) => {
      if (!seen) { seen = true; gsap.to(glow.current, { opacity: 1, duration: 0.6 }) }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); gx(e.clientX); gy(e.clientY)
      setHover((e.target as Element).closest<HTMLElement>(HOVERABLE))
    }
    resetHover.current = () => setHover(null)
    document.documentElement.classList.add('custom-cursor')
    addEventListener('mousemove', move)
    return () => { resetHover.current = () => {}; document.documentElement.classList.remove('custom-cursor'); removeEventListener('mousemove', move) }
  }, { dependencies: [motionOn], revertOnUpdate: true })

  // page changed: drop any hover state from the previous page
  useEffect(() => { resetHover.current() }, [pathname])

  return (
    <>
      <div className="glow" ref={glow} aria-hidden="true" />
      <div className="cur" ref={dot} aria-hidden="true" />
      <div className="cring" ref={ring} aria-hidden="true"><span /></div>
    </>
  )
}
