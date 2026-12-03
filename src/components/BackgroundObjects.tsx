import { useMemo, useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, useMotion, finePointer } from '../motion/MotionContext'

const SHAPES: Record<string, string> = {
  ring: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" stroke-width="5"/></svg>',
  dot: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="currentColor"/></svg>',
  plus: '<svg viewBox="0 0 100 100"><path d="M50 12v76M12 50h76" stroke="currentColor" stroke-width="13" stroke-linecap="round"/></svg>',
  seal: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="5 7"/><circle cx="50" cy="50" r="31" fill="none" stroke="currentColor" stroke-width="3"/><path d="M38 51l8 8 17-18" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arc: '<svg viewBox="0 0 100 100"><path d="M8 62a42 42 0 0 1 84 0" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/></svg>',
  tile: '<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="26" fill="#DCE3FB"/></svg>',
}
const KINDS = Object.keys(SHAPES)

type Obj = { kind: string; d: number; x: number; y: number; size: number; rot: number; op: number }

function makeObjects(count: number, seedStart: number): Obj[] {
  let seed = seedStart
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  return Array.from({ length: count }, (_, i) => {
    const d = 0.35 + rnd() * 1.05
    const kind = KINDS[i % KINDS.length]
    const base = kind === 'dot' ? 14 : kind === 'tile' ? 70 : 44
    const grow = kind === 'dot' ? 18 : 80
    return { kind, d, x: rnd() * 100, y: rnd() * 100, size: Math.round(base + d * grow), rot: Math.round(rnd() * 360), op: 0.14 + d * 0.22 }
  })
}

/** Decorative layer: depth parallax on scroll, scroll-velocity spin, cursor parallax + push-away. aria-hidden. */
export default function BackgroundObjects({ seed = 7 }: { seed?: number }) {
  const root = useRef<HTMLDivElement>(null)
  const { motionOn } = useMotion()
  const objects = useMemo(() => makeObjects(26, seed), [seed])

  useGSAP(() => {
    if (!motionOn || !root.current) return
    const objs = gsap.utils.toArray<HTMLElement>('.obj', root.current)
    const inner = objs.map(o => o.firstElementChild as HTMLElement)

    gsap.from(objs, { scale: 0, opacity: 0, duration: 1.2, ease: 'elastic.out(1,.6)', stagger: { each: 0.03, from: 'random' }, delay: 0.1 })

    objs.forEach(o => {
      const d = Number(o.dataset.d), r = Number(o.dataset.r)
      gsap.to(o, {
        y: () => ScrollTrigger.maxScroll(window) * (1 - d) * 0.55,
        rotation: r + (d - 0.8) * 260,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.8, invalidateOnRefresh: true },
      })
    })

    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: self => {
        const v = gsap.utils.clamp(-3000, 3000, self.getVelocity())
        gsap.to(inner, { rotation: (_i, el: HTMLElement) => (v / 120) * Number(el.parentElement!.dataset.d), scale: (_i, el: HTMLElement) => 1 + (Math.abs(v) / 12000) * Number(el.parentElement!.dataset.d), duration: 0.35, overwrite: 'auto' })
        gsap.to(inner, { rotation: 0, scale: 1, duration: 1.2, delay: 0.35, ease: 'power3.out', overwrite: false })
      },
    })

    if (!finePointer()) return
    const qs = inner.map((el, i) => ({ el, o: objs[i], d: Number(objs[i].dataset.d), qx: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }), qy: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }) }))
    let mX = innerWidth / 2, mY = innerHeight / 2, raf = 0
    const field = () => {
      raf = 0
      const R = 190
      for (const b of qs) {
        const r = b.o.getBoundingClientRect()
        if (r.bottom < -200 || r.top > innerHeight + 200) continue
        const cx = r.left + r.width / 2 - (Number(gsap.getProperty(b.el, 'x')) || 0)
        const cy = r.top + r.height / 2 - (Number(gsap.getProperty(b.el, 'y')) || 0)
        let tx = (mX / innerWidth - 0.5) * -60 * b.d
        let ty = (mY / innerHeight - 0.5) * -40 * b.d
        const dx = cx - mX, dy = cy - mY, dist = Math.hypot(dx, dy) || 1
        if (dist < R) { const f = (1 - dist / R) ** 2 * 110; tx += (dx / dist) * f; ty += (dy / dist) * f }
        b.qx(tx); b.qy(ty)
      }
    }
    const onMove = (e: MouseEvent) => { mX = e.clientX; mY = e.clientY; if (!raf) raf = requestAnimationFrame(field) }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(field) }
    addEventListener('mousemove', onMove)
    addEventListener('scroll', onScroll, { passive: true })
    return () => { removeEventListener('mousemove', onMove); removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, { scope: root, dependencies: [motionOn], revertOnUpdate: true })

  return (
    <div className="bgfx" ref={root} aria-hidden="true">
      {objects.map((o, i) => (
        <div key={i} className={'obj' + (i >= 13 ? ' many' : '')} data-d={o.d.toFixed(2)} data-r={o.rot}
          style={{ left: `${o.x}%`, top: `${o.y}%`, width: o.size, height: o.size, opacity: o.op, transform: `rotate(${o.rot}deg)` }}>
          <span dangerouslySetInnerHTML={{ __html: SHAPES[o.kind] }} />
        </div>
      ))}
    </div>
  )
}
