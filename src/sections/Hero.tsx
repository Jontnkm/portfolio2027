import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { projects, stats } from '../data/projects'
import { gsap, useGSAP, useMotion } from '../motion/MotionContext'
import { useMagnetic } from '../components/ui'

// every certified project gets a stamp (12 fills a 4 x 3 grid)
const STAMPS = projects.filter(p => p.certified)

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const { motionOn } = useMotion()
  const primary = useMagnetic<HTMLAnchorElement>()
  const secondary = useMagnetic<HTMLAnchorElement>()

  useGSAP(() => {
    if (!motionOn) return
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.eyebrow', { y: 20, opacity: 0, duration: 0.6 })
      .from('.h1 .mask > span', { yPercent: 110, duration: 0.9, stagger: 0.12 }, '-=0.3')
      .from('.lead, .btns', { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=0.5')
      .from('.stamp', {
        scale: 1.6, opacity: 0, rotation: () => gsap.utils.random(-25, 25), duration: 0.5, ease: 'back.out(2.2)',
        stagger: { each: 0.08, from: 'random' },
      }, '-=0.6')
      // ripple ring as the stamps land
      .to('.rip', { keyframes: [{ opacity: 0.8, scale: 1, duration: 0 }, { opacity: 0, scale: 1.5, duration: 0.7 }], stagger: { each: 0.08, from: 'random' } }, '<0.25')

    gsap.utils.toArray<HTMLElement>('.stats dd').forEach(dd => {
      const obj = { v: 0 }, end = Number(dd.dataset.v)
      gsap.to(obj, { v: end, duration: 1.6, ease: 'power2.out', snap: { v: 1 }, onUpdate: () => { dd.textContent = String(obj.v) }, scrollTrigger: { trigger: dd, start: 'top 92%' } })
    })
    gsap.from('.stats .rule', { scaleX: 0, duration: 1, ease: 'power3.inOut', stagger: 0.12, scrollTrigger: { trigger: '.stats', start: 'top 92%' } })

    // stamps wobble on hover
    const stamps = gsap.utils.toArray<HTMLElement>('.stamp')
    const enter = (e: Event) => gsap.to(e.currentTarget as Element, { rotation: gsap.utils.random(-14, 14), scale: 1.08, duration: 0.4, ease: 'back.out(3)' })
    const leave = (e: Event) => gsap.to(e.currentTarget as Element, { rotation: 0, scale: 1, duration: 0.6, ease: 'elastic.out(1,.4)' })
    stamps.forEach(s => { s.addEventListener('mouseenter', enter); s.addEventListener('mouseleave', leave) })
    return () => stamps.forEach(s => { s.removeEventListener('mouseenter', enter); s.removeEventListener('mouseleave', leave) })
  }, { scope: root, dependencies: [motionOn], revertOnUpdate: true })

  return (
    <section className="hero pad" ref={root} aria-labelledby="hero-title">
      <div className="in">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">웹 퍼블리셔 · UI 개발자</p>
            <h1 className="h1" id="hero-title">
              <span className="mask"><span>누구나 쓸 수 있는 화면을</span></span>
              <span className="mask"><span><span className="accent">인증</span>으로 증명합니다</span></span>
            </h1>
            <p className="lead">공공기관 포털을 중심으로 {stats.total}개 프로젝트를 퍼블리싱했고, 그중 {stats.certified}개에서 웹표준·웹접근성 인증마크를 받았습니다.</p>
            <div className="btns">
              <Link ref={primary} className="btn primary" to="/work">작업 보기</Link>
              <Link ref={secondary} className="btn" to="/accessibility">접근성 이야기</Link>
            </div>
          </div>
          <ul className="stamps" aria-label={`인증마크를 받은 프로젝트 ${STAMPS.length}곳`}>
            {STAMPS.map((p, i) => (
              <li key={p.slug} className={'stamp' + (i % 5 === 0 ? ' filled' : '')}>
                <span className="rip" aria-hidden="true" />
                <span><b>인증</b>{p.short}</span>
              </li>
            ))}
          </ul>
        </div>
        <dl className="stats">
          <div><dt>전체 프로젝트</dt><dd className="num" data-v={stats.total}>{stats.total}</dd><span className="rule" aria-hidden="true" /></div>
          <div><dt>웹접근성 인증마크</dt><dd className="num" data-v={stats.certified}>{stats.certified}</dd><span className="rule" aria-hidden="true" /></div>
          <div><dt>UI/UX PL 역할</dt><dd className="num" data-v={stats.pl}>{stats.pl}</dd><span className="rule" aria-hidden="true" /></div>
        </dl>
      </div>
    </section>
  )
}
