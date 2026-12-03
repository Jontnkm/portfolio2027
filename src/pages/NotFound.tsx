import { Link } from 'react-router-dom'
import { useTitle } from './useTitle'

export default function NotFound() {
  useTitle('페이지 없음')
  return (
    <section className="page-head pad" style={{ minHeight: '70vh', alignContent: 'center' }}>
      <div className="in" style={{ display: 'grid', gap: 18 }}>
        <p className="num accent" style={{ fontSize: 'clamp(80px, 14vw, 180px)', lineHeight: 1 }}>404</p>
        <h1 className="h2">페이지를 찾을 수 없어요</h1>
        <p><Link className="btn primary" to="/">홈으로</Link></p>
      </div>
    </section>
  )
}
