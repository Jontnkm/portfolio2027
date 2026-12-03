import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { hasDetail, projects, stats, type Project } from '../data/projects'
import { gsap, Flip, ScrollTrigger, useGSAP, useMotion, finePointer } from '../motion/MotionContext'
import { shade } from './ui'
import { shotUrl } from '../data/shots'

type Filter = 'all' | 'cert' | 'pl' | 'pub' | 'pri'
const FILTERS: { key: Filter; label: string; test: (p: Project) => boolean }[] = [
  { key: 'all', label: `전체 ${stats.total}`, test: () => true },
  { key: 'cert', label: `인증마크 ${stats.certified}`, test: p => p.certified },
  { key: 'pl', label: `PL ${stats.pl}`, test: p => p.role === 'UI/UX PL' },
  { key: 'pub', label: `공공 ${stats.public}`, test: p => p.sector === '공공' },
  { key: 'pri', label: `민간 ${stats.private}`, test: p => p.sector === '민간' },
]

export default function WorkList({ limit, heading }: { limit?: number; heading: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const flipState = useRef<Flip.FlipState | null>(null)
  const { motionOn } = useMotion()
  const [filter, setFilter] = useState<Filter>('all')
  const test = FILTERS.find(f => f.key === filter)!.test
  const source = limit ? projects.slice(0, limit) : projects
  const visible = source.filter(test)

  const choose = (key: Filter) => {
    if (motionOn && root.current) flipState.current = Flip.getState(root.current.querySelectorAll('.row'))
    setFilter(key)
  }

  // FLIP after React re-renders the filtered rows
  useGSAP(() => {
    const st = flipState.current
    flipState.current = null
    if (st && motionOn) {
      Flip.from(st, { duration: 0.55, ease: 'power2.inOut', absolute: true, onEnter: els => gsap.fromTo(els, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.4 }), onLeave: els => gsap.to(els, { opacity: 0, duration: 0.3 }) })
    }
    ScrollTrigger.refresh()
  }, { scope: root, dependencies: [filter] })

  // staggered entrance + hover preview
  useGSAP(() => {
    if (!motionOn || !root.current) return
    ScrollTrigger.batch(root.current.querySelectorAll('.row'), { start: 'top 90%', once: true, onEnter: els => gsap.from(els, { y: 30, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'power2.out' }) })
    if (!finePointer() || !preview.current) return
    const pv = preview.current
    const px = gsap.quickTo(pv, 'x', { duration: 0.5, ease: 'power3' }), py = gsap.quickTo(pv, 'y', { duration: 0.5, ease: 'power3' })
    const move = (e: MouseEvent) => { px(e.clientX + 24); py(e.clientY - 90) }
    const img = pv.querySelector('img')!
    const big = pv.querySelector<HTMLElement>('.big')!
    // preload so switching rows never shows the previous project's image
    root.current.querySelectorAll<HTMLElement>('.row[data-img]').forEach(r => { new Image().src = r.dataset.img! })
    let current: HTMLElement | null = null
    const show = (row: HTMLElement) => {
      const src = row.dataset.img
      img.onload = null
      if (src) {
        if (img.getAttribute('src') !== src) {
          img.style.visibility = 'hidden'
          img.onload = () => { img.style.visibility = '' }
          img.src = src
          if (img.complete) img.style.visibility = ''
        }
        img.hidden = false
      } else img.hidden = true
      big.textContent = src ? '' : row.dataset.short ?? ''
      gsap.to(pv, { opacity: 1, scale: 1, backgroundColor: shade(Number(row.dataset.i)), duration: 0.35, ease: 'power3.out', overwrite: 'auto' })
    }
    // overwrite: a hide must cancel a show that is still running (and vice versa)
    const hide = () => { gsap.to(pv, { opacity: 0, scale: 0.6, duration: 0.3, overwrite: 'auto' }) }
    // delegated, so rows re-created by the filter keep working
    const over = (e: MouseEvent) => {
      const row = (e.target as Element).closest<HTMLElement>('.row')
      if (row === current) return
      current = row
      if (!row) hide()
      else show(row)
    }
    const list = root.current.querySelector<HTMLElement>('.list')!
    addEventListener('mousemove', move)
    list.addEventListener('mouseover', over)
    const leave = () => { current = null; hide() }
    list.addEventListener('mouseleave', leave)
    return () => { removeEventListener('mousemove', move); list.removeEventListener('mouseover', over); list.removeEventListener('mouseleave', leave) }
  }, { scope: root, dependencies: [motionOn], revertOnUpdate: true })

  return (
    <div ref={root}>
      <div className="w-head">
        {heading}
        <div className="filters" role="group" aria-label="작업 필터">
          {FILTERS.map(f => (
            <button key={f.key} type="button" className="chip" aria-pressed={filter === f.key} onClick={() => choose(f.key)}>{f.label}</button>
          ))}
        </div>
      </div>
      <p className="count" aria-live="polite">{visible.length}개 프로젝트</p>
      <ul className="list">
        {visible.map(p => {
          const i = projects.indexOf(p)
          const cells = <>
            <span className="n">{p.name}</span>
            <span className="m">{p.sector}</span>
            <span className="m">{p.role}</span>
            <span className="num">{p.contribution}%</span>
            <span className="c">{p.certified ? '인증마크 획득' : ''}</span>
          </>
          const data = {
            'data-flip-id': p.slug, 'data-short': p.short, 'data-i': i,
            'data-img': p.shots === false ? undefined : shotUrl(p.slug, 1),
          }
          return (
            <li key={p.slug} style={{ display: 'contents' }}>
              {hasDetail(p)
                ? <Link className="row" to={`/work/${p.slug}`} {...data} data-cursor="보기">{cells}</Link>
                : <div className="row" {...data}>{cells}</div>}
            </li>
          )
        })}
      </ul>
      <div className="preview" ref={preview} aria-hidden="true"><img alt="" hidden /><div className="big" /></div>
    </div>
  )
}
