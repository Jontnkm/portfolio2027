import { useRef, type ReactNode } from 'react'
import type { Project } from '../data/projects'
import { shotUrl } from '../data/shots'
import { gsap, useGSAP, useMotion } from '../motion/MotionContext'

const SHADES = ['#2D4FD6', '#1F3AA8', '#3C5EEA']
export const shade = (i: number) => SHADES[i % SHADES.length]

/** Thumbnail: shows project art until a real screenshot is added (src/assets/work/<slug>-1.jpg). */
export function Thumb({ project, index }: { project: Project; index: number }) {
  const image = shotUrl(project.slug, 1)
  return (
    <div className="thumb" style={{ background: shade(index) }}>
      {image ? <img src={image} alt="" /> : <>
        <div className="art" />
        <span className="tag">화면 캡처 자리</span>
      </>}
      {!image && <span className="big" aria-hidden="true">{project.short}</span>}
    </div>
  )
}

/** Screenshot box: the image when there is one, otherwise a labelled placeholder. */
export function Shot({ label, src, alt, className = '', style }: { label: string; src?: string; alt?: string; className?: string; style?: React.CSSProperties }) {
  if (src) return <div className={'shot has-img ' + className} style={style}><img src={src} alt={alt ?? ''} loading="lazy" /></div>
  return <div className={'shot ' + className} style={style} role="img" aria-label={label}>{label}</div>
}

/** Heading whose text slides up from a mask when it scrolls into view. */
export function RevealHeading({ as: Tag = 'h2', className = 'h2', children, id }: { as?: 'h1' | 'h2'; className?: string; children: ReactNode; id?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const { motionOn } = useMotion()
  useGSAP(() => {
    if (!motionOn) return
    gsap.from(ref.current!.querySelector('.mask > span'), { yPercent: 110, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 88%' } })
  }, { scope: ref, dependencies: [motionOn], revertOnUpdate: true })
  return <Tag ref={ref} className={className} id={id}><span className="mask"><span>{children}</span></span></Tag>
}

/** Magnetic hover for buttons (pointer devices, motion on). */
export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const { motionOn } = useMotion()
  useGSAP(() => {
    const el = ref.current
    if (!el || !motionOn || !matchMedia('(pointer: fine)').matches) return
    const move = (e: MouseEvent) => { const r = el.getBoundingClientRect(); gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.3 }) }
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,.4)' })
    el.addEventListener('mousemove', move); el.addEventListener('mouseleave', leave)
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave) }
  }, { dependencies: [motionOn], revertOnUpdate: true })
  return ref
}

export function MagneticLink(props: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const ref = useMagnetic<HTMLAnchorElement>()
  return <a ref={ref} {...props} />
}
