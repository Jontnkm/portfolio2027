import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { stats } from '../data/projects'
import { gsap, useGSAP, useMotion } from '../motion/MotionContext'
import { RevealHeading } from '../components/ui'

const R = 44, C = 2 * Math.PI * R
const RINGS = [
  { label: '인증 비율', value: Math.round((stats.certified / stats.total) * 100), unit: '%' },
  { label: '공공 프로젝트', value: stats.public, max: stats.total, unit: '건' },
  { label: '인증마크', value: stats.certified, max: stats.total, unit: '건' },
]

export default function A11yBand() {
  const root = useRef<HTMLElement>(null)
  const { motionOn } = useMotion()

  useGSAP(() => {
    if (!motionOn) return
    // section darkens as it arrives
    gsap.fromTo(root.current, { backgroundColor: 'rgba(15,20,48,0)', color: '#111' }, { backgroundColor: 'rgba(15,20,48,0.94)', color: '#fff', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 30%', scrub: true } })
    gsap.from('.checks li', { x: -24, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: '.checks', start: 'top 85%' } })
    gsap.utils.toArray<SVGCircleElement>('.ring .fg').forEach(fg => {
      const ring = fg.closest('.ring') as HTMLElement
      const end = C * (1 - Number(ring.dataset.p))
      const num = ring.querySelector('.num b')!, v = Number(ring.dataset.v), o = { v: 0 }
      const st = { trigger: ring, start: 'top 85%' }
      gsap.fromTo(fg, { strokeDashoffset: C }, { strokeDashoffset: end, duration: 1.6, ease: 'power3.out', scrollTrigger: st })
      gsap.to(o, { v, duration: 1.6, ease: 'power3.out', snap: { v: 1 }, onUpdate: () => { num.textContent = String(o.v) }, scrollTrigger: st })
    })
  }, { scope: root, dependencies: [motionOn], revertOnUpdate: true })

  return (
    <section className="a11y pad" ref={root} aria-labelledby="a11y-title">
      <div className="in a-grid">
        <div>
          <p className="eyebrow" style={{ color: '#7E97FF' }}>Accessibility</p>
          <RevealHeading id="a11y-title">접근성은 마지막 점검이 아니라 첫 설계입니다</RevealHeading>
          <p className="lead">이 사이트도 같은 기준으로 만들었습니다. 오른쪽 위 버튼으로 모든 모션을 끌 수 있어요.</p>
          <ul className="checks">
            <li>키보드만으로 모든 기능 사용</li>
            <li>스크린리더용 대체 텍스트와 랜드마크</li>
            <li>명도 대비 4.5:1 이상</li>
            <li>움직임 줄이기 설정 존중</li>
          </ul>
          <div className="btns" style={{ marginTop: 28 }}>
            <Link className="btn" to="/accessibility" style={{ background: 'transparent', color: 'inherit', borderColor: 'currentColor' }}>인증 내역 보기</Link>
          </div>
        </div>
        <div>
          <div className="rings">
            {RINGS.map(r => {
              const p = r.max ? r.value / r.max : r.value / 100
              return (
                <div className="ring" key={r.label} data-p={p} data-v={r.value}>
                  <div className="dial">
                    <svg viewBox="0 0 100 100" aria-hidden="true">
                      <circle className="bg" cx="50" cy="50" r={R} />
                      <circle className="fg" cx="50" cy="50" r={R} strokeDasharray={C} strokeDashoffset={C * (1 - p)} />
                    </svg>
                    <span className="num"><b>{r.value}</b><small>{r.unit}</small></span>
                  </div>
                  <span className="lbl">{r.label}</span>
                </div>
              )
            })}
          </div>
          <p className="note">전체 {stats.total}개 프로젝트 기준</p>
        </div>
      </div>
    </section>
  )
}
