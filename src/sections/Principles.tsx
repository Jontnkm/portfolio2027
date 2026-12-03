import { useRef } from 'react'
import { gsap, useGSAP, useMotion } from '../motion/MotionContext'
import { stats } from '../data/projects'

const STATEMENT = '보기 좋은 화면보다 먼저, 누구나 끝까지 쓸 수 있는 화면을 만듭니다.'
const SKILLS = ['HTML5', 'CSS3 / SCSS', 'JavaScript', 'jQuery', 'React', 'TypeScript', 'GSAP', '웹접근성 (KWCAG 2.2)', 'Figma', 'Git']

export default function Principles() {
  const root = useRef<HTMLElement>(null)
  const { motionOn } = useMotion()

  useGSAP(() => {
    if (!motionOn) return
    gsap.fromTo('.word', { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.stmt', start: 'top 80%', end: 'bottom 45%', scrub: true } })
    gsap.from('.cols > div', { y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.cols', start: 'top 85%' } })
    gsap.from('.skills .chip', { y: 16, opacity: 0, duration: 0.4, stagger: 0.04, ease: 'back.out(2)', scrollTrigger: { trigger: '.skills', start: 'top 90%' } })
  }, { scope: root, dependencies: [motionOn], revertOnUpdate: true })

  return (
    <section className="pr pad" id="about" ref={root} aria-labelledby="about-title">
      <div className="in">
        <h2 className="visually-hidden" id="about-title">소개</h2>
        <p className="stmt">{STATEMENT.split(' ').map((w, i) => <span className="word" key={i}>{w}</span>)}</p>
        <div className="cols">
          <div>
            <h3>기준을 먼저 세웁니다</h3>
            <p>UI/UX PL로 화면 구조, 마크업 규칙, 컴포넌트 기준을 정리해 팀이 같은 품질로 작업하게 합니다.</p>
            <small>PL 프로젝트 {stats.pl}건</small>
          </div>
          <div>
            <h3>인증으로 증명합니다</h3>
            <p>웹표준·웹접근성 심사를 직접 대응하며 키보드, 스크린리더, 명도 대비를 처음부터 설계에 넣습니다.</p>
            <small>인증마크 {stats.certified}건</small>
          </div>
          <div>
            <h3>끝까지 책임집니다</h3>
            <p>대부분의 프로젝트에서 퍼블리싱을 100% 맡아 기획부터 오픈 후 유지보수까지 함께했습니다.</p>
            <small>기여도 100% 프로젝트 {stats.full}건</small>
          </div>
        </div>
        <ul className="chips skills" aria-label="기술">
          {SKILLS.map(s => <li key={s} className="chip">{s}</li>)}
        </ul>
      </div>
    </section>
  )
}
