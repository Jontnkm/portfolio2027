import WorkList from '../components/WorkList'
import { RevealHeading } from '../components/ui'
import { stats } from '../data/projects'
import { useTitle } from './useTitle'

export default function Work() {
  useTitle('작업')
  return (
    <>
      <header className="page-head pad">
        <div className="in" style={{ display: 'grid', gap: 18 }}>
          <p className="eyebrow">Work</p>
          <RevealHeading as="h1" className="h1">작업 {stats.total}</RevealHeading>
          <p className="lead">공공 {stats.public}건, 민간 {stats.private}건. 이름을 누르면 사례를 볼 수 있어요(작성된 프로젝트만).</p>
        </div>
      </header>
      <section className="pad" style={{ paddingBottom: 110 }} aria-label="프로젝트 목록">
        <div className="in">
          <WorkList heading={<span />} />
        </div>
      </section>
    </>
  )
}
