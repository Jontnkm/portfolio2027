import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, Flip)

type Motion = { motionOn: boolean; toggleMotion: () => void }
const MotionCtx = createContext<Motion>({ motionOn: false, toggleMotion: () => {} })

const KEY = 'motion'
const prefersReduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

function readInitial() {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'off') return false
    if (saved === 'on') return true
  } catch { /* storage blocked */ }
  return !prefersReduced()
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [motionOn, setMotionOn] = useState(readInitial)

  useEffect(() => {
    document.documentElement.classList.toggle('motion-off', !motionOn)
    try { localStorage.setItem(KEY, motionOn ? 'on' : 'off') } catch { /* ignore */ }
    // layout changes (pin spacers removed/added) need a fresh measurement
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [motionOn])

  const toggleMotion = useCallback(() => setMotionOn(v => !v), [])
  return <MotionCtx.Provider value={{ motionOn, toggleMotion }}>{children}</MotionCtx.Provider>
}

export const useMotion = () => useContext(MotionCtx)
export const finePointer = () => typeof matchMedia !== 'undefined' && matchMedia('(pointer: fine)').matches
export { gsap, ScrollTrigger, Flip, useGSAP }
