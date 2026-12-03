import { Link } from 'react-router-dom'
import Hero from '../sections/Hero'
import Featured from '../sections/Featured'
import Principles from '../sections/Principles'
import A11yBand from '../sections/A11yBand'
import Contact from '../sections/Contact'
import WorkList from '../components/WorkList'
import { RevealHeading } from '../components/ui'
import { stats } from '../data/projects'
import { useTitle } from './useTitle'

export default function Home() {
  useTitle()
  return (
    <>
      <Hero />
      <Featured />
      <section className="work pad" aria-labelledby="work-title">
        <div className="in">
          <WorkList heading={<RevealHeading id="work-title">전체 작업 {stats.total}</RevealHeading>} />
          <p style={{ marginTop: 28 }}><Link className="btn" to="/work">작업 페이지로</Link></p>
        </div>
      </section>
      <Principles />
      <A11yBand />
      <Contact />
    </>
  )
}
