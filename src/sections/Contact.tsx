import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, useMotion } from '../motion/MotionContext'
import { profile } from '../data/profile'
import { MagneticLink } from '../components/ui'

export default function Contact() {
  const root = useRef<HTMLElement>(null)
  const { motionOn } = useMotion()

  useGSAP(() => {
    if (!motionOn) return
    const row = root.current!.querySelector<HTMLElement>('.marquee')!
    // endless loop whose speed and direction follow scroll velocity
    const loop = gsap.to(row, { xPercent: -50, ease: 'none', duration: 18, repeat: -1 })
    let dir = 1
    ScrollTrigger.create({
      trigger: root.current, start: 'top bottom', end: 'bottom top',
      onUpdate: self => {
        const v = self.getVelocity()
        if (Math.abs(v) > 10) dir = v > 0 ? 1 : -1
        gsap.to(loop, { timeScale: dir * (1 + Math.min(Math.abs(v) / 300, 6)), duration: 0.2, overwrite: true })
        gsap.to(loop, { timeScale: dir, duration: 1, delay: 0.2 })
      },
    })
    gsap.from('.c-body > *', { y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.c-body', start: 'top 90%' } })
  }, { scope: root, dependencies: [motionOn], revertOnUpdate: true })

  const words = <><span>LET'S <em>WORK</em> TOGETHER</span><span aria-hidden="true">·</span></>

  return (
    <section className="contact" id="contact" ref={root} aria-labelledby="contact-title">
      <h2 className="visually-hidden" id="contact-title">연락처</h2>
      <div className="marquee" aria-hidden="true">{words}{words}{words}{words}</div>
      <div className="c-body pad in">
        <p className="mail">
          <small>함께 일할 기회를 기다리고 있어요</small>
          {profile.email ? <a href={`mailto:${profile.email}`}>{profile.email}</a> : <span>이메일 주소를 profile.ts에 넣어 주세요</span>}
        </p>
        <div className="btns">
          <MagneticLink className="btn primary" href={profile.github} target="_blank" rel="noreferrer">GitHub</MagneticLink>
          {profile.resumeUrl && <MagneticLink className="btn" href={profile.resumeUrl} target="_blank" rel="noreferrer">이력서</MagneticLink>}
        </div>
      </div>
    </section>
  )
}
