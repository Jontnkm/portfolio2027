import { useEffect } from 'react'
import { profile } from '../data/profile'

export function useTitle(page?: string) {
  useEffect(() => {
    document.title = page ? `${page} | ${profile.name} 포트폴리오` : `${profile.name} | 웹 퍼블리셔 포트폴리오`
  }, [page])
}
