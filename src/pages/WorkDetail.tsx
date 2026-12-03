import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findProject, nextProject } from '../data/projects'
import { gsap, useGSAP, useMotion } from '../motion/MotionContext'
import { RevealHeading, Shot } from '../components/ui'
import { shotUrl } from '../data/shots'
import NotFound from './NotFound'
import { useTitle } from './useTitle'

const Guide = ({ children }: { children: React.ReactNode }) => <p className="guide">작성 가이드: {children}</p>

export default function WorkDetail() {
  const { slug } = useParams()
  const p = findProject(slug)
  const root = useRef<HTMLDivElement>(null)
  const { motionOn } = useMotion()
  useTitle(p?.name)

  useGSAP(() => {
    if (!motionOn || !p) return
    gsap.from('.meta-grid > div', { y: 24, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out', delay: 0.2 })
    if (p.shots !== false) gsap.fromTo('.hero-shot', { clipPath: 'inset(12% 8% 12% 8% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 12px)', ease: 'none', scrollTrigger: { trigger: '.hero-shot', start: 'top 90%', end: 'top 30%', scrub: true } })
    gsap.utils.toArray<HTMLElement>('.story > section, .gallery > *').forEach(el => gsap.from(el, { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))
  }, { scope: root, dependencies: [motionOn, slug], revertOnUpdate: true })

  if (!p) return <NotFound />
  const s = p.story ?? {}
  const next = nextProject(p)

  return (
    <div ref={root}>
      <header className="page-head pad">
        <div className="in" style={{ display: 'grid', gap: 18 }}>
          <Link className="back" to="/work">← 작업 목록</Link>
          <div className="chips">
            {p.certified && <span className="chip accent">웹접근성 인증마크</span>}
            <span className="chip">{p.sector}</span>
            <span className="chip">{p.role}</span>
          </div>
          <RevealHeading as="h1" className="h1">{p.name}</RevealHeading>
          {p.summary && <p className="lead">{p.summary}</p>}
          <dl className="meta-grid">
            <div><dt>기간</dt><dd>{s.period ?? '입력 필요'}</dd></div>
            <div><dt>역할</dt><dd>{p.role}</dd></div>
            <div><dt>퍼블리싱 기여도</dt><dd className="num">{p.contribution}%</dd></div>
            <div><dt>사이트</dt><dd>{p.closed ? '서비스 종료' : p.url ? <a className="tap" href={p.url} target="_blank" rel="noreferrer">바로가기 <span aria-hidden="true">↗</span><span className="visually-hidden">(새 창)</span></a> : '주소 확인 필요'}</dd></div>
          </dl>
        </div>
      </header>

      {p.shots !== false && (
        <div className="pad"><div className="in"><Shot className="hero-shot" src={shotUrl(p.slug, 1)} alt={`${p.name} 메인 화면`} label={`${p.name} 메인 화면 캡처 자리`} style={{ aspectRatio: '16 / 8' }} /></div></div>
      )}

      <div className="pad">
        <div className="in story">
          <section>
            <h2>개요</h2>
            {s.overview ? <p>{s.overview}</p> : <Guide>어떤 기관의 어떤 서비스인지, 사용자는 누구인지 2~3문장으로 적어 주세요.</Guide>}
          </section>
          <section>
            <h2>맡은 일</h2>
            {s.roles?.length ? <ul className="roles">{s.roles.map(r => <li key={r}>{r}</li>)}</ul> : <Guide>직접 한 일을 3~5줄 목록으로. 예: 마크업 규칙 수립, 공통 컴포넌트 제작, 인증 심사 대응.</Guide>}
          </section>
          {s.stack?.length ? (
            <section>
              <h2>사용 기술</h2>
              <ul className="chips" aria-label="사용 기술">{s.stack.map(t => <li key={t} className="chip">{t}</li>)}</ul>
            </section>
          ) : null}
          <section>
            <h2>팀</h2>
            {s.team ? <p>{s.team}</p> : <Guide>팀 구성과 내 위치. 예: 기획 2 · 디자인 2 · 퍼블리싱 3(PL) · 개발 5.</Guide>}
          </section>
          {p.shots !== false && (
            <div className="gallery">
              <Shot src={shotUrl(p.slug, 2)} alt={`${p.name} PC 서브 화면`} label="PC 화면 캡처 자리" />
              <Shot src={shotUrl(p.slug, 3)} alt={`${p.name} PC 상세 화면`} label="PC 상세 화면 캡처 자리" />
              <Shot className="phone" src={shotUrl(p.slug, 4)} alt={`${p.name} 모바일 화면`} label="모바일 화면 캡처 자리" />
            </div>
          )}
        </div>
      </div>

      {next && next !== p && (
        <section className="next pad" aria-label="다음 프로젝트">
          <div className="in" style={{ display: 'grid', gap: 12 }}>
            <p className="muted">다음 프로젝트</p>
            <Link className="title h2" to={`/work/${next.slug}`} data-cursor="다음">{next.name} →</Link>
          </div>
        </section>
      )}
    </div>
  )
}
