import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { projects, stats } from '../data/projects'
import { gsap, useGSAP, useMotion } from '../motion/MotionContext'
import { RevealHeading } from '../components/ui'
import { useTitle } from './useTitle'

const certified = projects.filter(p => p.certified)

export default function Accessibility() {
  const root = useRef<HTMLDivElement>(null)
  const { motionOn } = useMotion()
  useTitle('접근성')

  useGSAP(() => {
    if (!motionOn) return
    gsap.from('.table tbody tr', { y: 20, opacity: 0, duration: 0.5, stagger: 0.04, ease: 'power2.out', scrollTrigger: { trigger: '.table', start: 'top 85%' } })
    gsap.from('.cols > div', { y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.cols', start: 'top 85%' } })
  }, { scope: root, dependencies: [motionOn], revertOnUpdate: true })

  return (
    <div ref={root}>
      <header className="page-head pad">
        <div className="in" style={{ display: 'grid', gap: 18 }}>
          <p className="eyebrow">Accessibility</p>
          <RevealHeading as="h1" className="h1">인증마크 {stats.certified}건의 기록</RevealHeading>
          <p className="lead">웹표준·웹접근성 인증은 마지막에 받는 점수가 아니라 처음부터 지키는 규칙이라고 생각합니다.</p>
        </div>
      </header>

      <section className="band pad" aria-labelledby="how-title">
        <div className="in">
          <RevealHeading id="how-title">일하는 방식</RevealHeading>
          <div className="cols" style={{ marginTop: 40 }}>
            <div><h3>설계 단계</h3><p>디자인 시안에서 명도 대비, 포커스 순서, 대체 텍스트가 필요한 요소를 먼저 표시합니다.</p></div>
            <div><h3>마크업 단계</h3><p>랜드마크와 제목 구조를 잡고, 표·폼·탭 같은 컴포넌트를 키보드와 스크린리더로 직접 확인합니다.</p></div>
            <div><h3>심사 단계</h3><p>심사 지적 사항을 공통 규칙으로 정리해 다음 프로젝트에 반영합니다.</p></div>
          </div>
        </div>
      </section>

      <section className="band pad" aria-labelledby="list-title">
        <div className="in">
          <RevealHeading id="list-title">인증 내역</RevealHeading>
          <div className="scroll-x" style={{ marginTop: 32 }}>
            <table className="table">
              <caption className="visually-hidden">웹표준·웹접근성 인증마크를 받은 프로젝트</caption>
              <thead><tr><th scope="col">프로젝트</th><th scope="col">구분</th><th scope="col">역할</th><th scope="col">기여도</th><th scope="col">인증</th></tr></thead>
              <tbody>
                {certified.map(p => (
                  <tr key={p.slug}>
                    <td>{p.url ? <a href={p.url} target="_blank" rel="noreferrer">{p.name}<span className="visually-hidden">(새 창)</span></a> : p.name}</td>
                    <td>{p.sector}</td>
                    <td>{p.role}</td>
                    <td className="num">{p.contribution}%</td>
                    <td><span className="chip accent">인증마크</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band pad" aria-labelledby="site-title" style={{ paddingBottom: 120 }}>
        <div className="in" style={{ display: 'grid', gap: 16 }}>
          <RevealHeading id="site-title">이 사이트에서는</RevealHeading>
          <p className="lead">모션이 많은 사이트지만, 운영체제의 '움직임 줄이기' 설정을 따르고 상단 버튼으로 언제든 끌 수 있어요. 장식 요소는 스크린리더에서 숨기고, 모든 링크와 버튼은 키보드로 쓸 수 있습니다.</p>
          <p><Link className="btn" to="/">홈으로</Link></p>
        </div>
      </section>
    </div>
  )
}
