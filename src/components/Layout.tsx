import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP, useMotion } from '../motion/MotionContext'
import BackgroundObjects from './BackgroundObjects'
import Cursor from './Cursor'
import { profile } from '../data/profile'

function Nav() {
  const { motionOn, toggleMotion } = useMotion()
  return (
    <header className="nav pad">
      <Link className="logo" to="/">TH.KIM</Link>
      <nav aria-label="주요 메뉴" style={{ marginLeft: 'auto' }}>
        <ul className="nav-links">
          <li><NavLink to="/work">작업</NavLink></li>
          <li><Link to="/#about">소개</Link></li>
          <li><NavLink to="/accessibility">접근성</NavLink></li>
          <li><Link to="/#contact">연락처</Link></li>
        </ul>
      </nav>
      <button className="toggle" type="button" aria-pressed={!motionOn} onClick={toggleMotion}>
        {motionOn ? '모션 끄기' : '모션 켜기'}
      </button>
    </header>
  )
}

function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  const { motionOn } = useMotion()
  useGSAP(() => {
    if (!motionOn) return
    gsap.to(bar.current, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
  }, { dependencies: [motionOn], revertOnUpdate: true })
  return <div className="progress" ref={bar} aria-hidden="true" />
}

/** Scroll to top (or to #hash) on navigation, then re-measure triggers for the new page. */
function RouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [pathname, hash])
  return null
}

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <>
      <a className="skip" href="#main">본문 바로가기</a>
      <ScrollProgress />
      <BackgroundObjects key={pathname} seed={pathname === '/' ? 7 : 11} />
      <Cursor />
      <Nav />
      <RouteEffects />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer pad">
        <span>© 2026 {profile.name}</span>
        <span>React로 직접 만들었습니다 · <a className="tap" href="https://github.com/Jontnkm/portfolio2027">소스 보기</a></span>
      </footer>
    </>
  )
}
