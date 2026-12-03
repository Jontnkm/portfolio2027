import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { featured, metaLine } from '../data/projects'
import { gsap, useGSAP, useMotion, finePointer } from '../motion/MotionContext'
import { RevealHeading, Thumb } from '../components/ui'

export default function Featured() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const { motionOn } = useMotion()

  useGSAP(() => {
    if (!motionOn || !track.current || !root.current) return
    const mm = gsap.matchMedia()
    // desktop: pin the section and slide the cards sideways
    mm.add('(min-width: 901px)', () => {
      const el = track.current!
      const dist = () => Math.max(0, el.scrollWidth - innerWidth)
      const move = gsap.to(el, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
      })
      gsap.to('.f-prog i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), scrub: true } })
      gsap.utils.toArray<HTMLElement>('.card').forEach(card => {
        // the big label only exists on cards without a screenshot
        const big = card.querySelector('.big')
        if (big) gsap.from(big, { xPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: move, start: 'left 95%', end: 'left 45%', scrub: true } })
      })
    })
    // mobile: cards rise in
    mm.add('(max-width: 900px)', () => {
      gsap.utils.toArray<HTMLElement>('.card').forEach(card => gsap.from(card, { y: 60, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 88%' } }))
    })

    // 3D tilt on hover (pointer only)
    if (finePointer()) {
      const cards = gsap.utils.toArray<HTMLElement>('.card')
      const move = (e: MouseEvent) => {
        const c = e.currentTarget as HTMLElement, r = c.getBoundingClientRect()
        gsap.to(c, { rotationY: ((e.clientX - r.left) / r.width - 0.5) * 8, rotationX: -((e.clientY - r.top) / r.height - 0.5) * 8, transformPerspective: 900, duration: 0.4 })
      }
      const leave = (e: MouseEvent) => gsap.to(e.currentTarget as Element, { rotationX: 0, rotationY: 0, duration: 0.7, ease: 'elastic.out(1,.5)' })
      cards.forEach(c => { c.addEventListener('mousemove', move); c.addEventListener('mouseleave', leave) })
      return () => { mm.revert(); cards.forEach(c => { c.removeEventListener('mousemove', move); c.removeEventListener('mouseleave', leave) }) }
    }
    return () => mm.revert()
  }, { scope: root, dependencies: [motionOn], revertOnUpdate: true })

  return (
    <section className="featured" ref={root} aria-labelledby="featured-title">
      <div className="f-head pad in">
        <div>
          <RevealHeading id="featured-title">대표 작업</RevealHeading>
          <p className="muted">기준을 세우고 웹접근성 인증까지 끝낸 프로젝트</p>
        </div>
        <div className="f-prog" aria-hidden="true"><i /></div>
      </div>
      <div className="track" ref={track}>
        {featured.map((p, i) => (
          <Link key={p.slug} className="card" to={`/work/${p.slug}`} data-cursor="자세히">
            <Thumb project={p} index={i} />
            <div className="card-body">
              <div className="chips">
                {p.certified && <span className="chip accent">인증마크</span>}
                <span className="chip">{p.role}</span>
              </div>
              <h3>{p.name}</h3>
              <p>{metaLine(p)}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
