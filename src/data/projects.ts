export type Project = {
  slug: string
  name: string
  short: string // 썸네일·도장에 쓰는 짧은 이름
  sector: '공공' | '민간'
  role: '퍼블리싱' | 'UI/UX PL'
  contribution: number // 퍼블리싱 기여도 %
  certified: boolean // 웹표준·웹접근성 인증마크
  url?: string
  featured?: boolean
  summary?: string
  /** 사례 상세 원고. 비어 있으면 '작성 가이드'가 보입니다. */
  story?: {
    period?: string
    team?: string
    overview?: string
    roles?: string[]
    challenge?: string
  }
}

export const projects: Project[] = [
  {
    slug: 'spowell', name: '체육인복지지원포털', short: 'SPOWELL', sector: '공공', role: 'UI/UX PL', contribution: 100, certified: true,
    url: 'https://spowell.kspo.or.kr/', featured: true,
    summary: '국민체육진흥공단의 체육인 복지 지원 포털입니다. UI/UX PL로 화면 구조와 퍼블리싱 기준을 정하고, 전 화면 퍼블리싱과 웹표준·웹접근성 인증 대응을 맡았습니다.',
    story: { roles: ['UI/UX PL: 화면 구조와 퍼블리싱 기준 수립', '전 화면 퍼블리싱 (기여도 100%)', '웹표준·웹접근성 인증 대응'] },
  },
  {
    slug: 'adiga', name: '대학입시포털 ADIGA', short: 'ADIGA', sector: '공공', role: 'UI/UX PL', contribution: 100, certified: true,
    url: 'https://www.adiga.kr/', featured: true,
    summary: '대학입시 정보 포털입니다. UI/UX PL로 화면 구조와 퍼블리싱 기준을 정하고, 퍼블리싱과 웹표준·웹접근성 인증 대응을 맡았습니다.',
  },
  {
    slug: 'kra', name: '한국마사회 기업홈페이지', short: 'KRA', sector: '공공', role: '퍼블리싱', contribution: 100, certified: true,
    url: 'https://www.kra.co.kr/main.do', featured: true,
    summary: '한국마사회 기업 홈페이지 퍼블리싱을 전담하고 웹표준·웹접근성 인증마크를 획득했습니다.',
  },
  // 기존 사이트에서는 링크가 체육인복지지원포털로 잘못 걸려 있었어요. 실제 주소를 확인해 url을 채워 주세요.
  { slug: 'arex', name: '공항철도 예약시스템·홈페이지', short: 'AREX', sector: '공공', role: '퍼블리싱', contribution: 100, certified: true },
  { slug: 'nfa', name: '국민체력100 홈페이지·관리시스템', short: '국민체력100', sector: '공공', role: '퍼블리싱', contribution: 100, certified: true, url: 'https://nfa.kspo.or.kr/main.kspo' },
  { slug: 'kspo', name: '국민체육진흥공단', short: 'KSPO', sector: '공공', role: '퍼블리싱', contribution: 80, certified: true, url: 'https://kspo.or.kr/kspo/main/main.do' },
  { slug: 'svoucher', name: '스포츠강좌이용권', short: '강좌이용권', sector: '공공', role: '퍼블리싱', contribution: 100, certified: true, url: 'https://svoucher.kspo.or.kr/main.do' },
  { slug: 'sqms', name: '체육지도자연수', short: '지도자연수', sector: '공공', role: '퍼블리싱', contribution: 100, certified: true, url: 'https://sqms.kspo.or.kr/index.kspo' },
  { slug: 'cleansports', name: '불법스포츠토토신고센터', short: '클린스포츠', sector: '공공', role: '퍼블리싱', contribution: 100, certified: true, url: 'https://cleansports.kspo.or.kr/cleansports/main/main.do' },
  { slug: 'letsrun-seoul', name: '렛츠런파크 서울', short: '렛츠런 서울', sector: '공공', role: '퍼블리싱', contribution: 50, certified: true, url: 'https://park.kra.co.kr/main/seoul' },
  { slug: 'letsrun-jeju', name: '렛츠런파크 제주', short: '렛츠런 제주', sector: '공공', role: '퍼블리싱', contribution: 50, certified: true, url: 'https://park.kra.co.kr/main/jeju' },
  { slug: 'letsrun-busan', name: '렛츠런파크 부산경남', short: '렛츠런 부경', sector: '공공', role: '퍼블리싱', contribution: 50, certified: true, url: 'https://park.kra.co.kr/main/busan' },
  { slug: 'btv', name: 'SK BTV우리동네광고', short: 'BTV', sector: '민간', role: 'UI/UX PL', contribution: 50, certified: false, url: 'https://btvtownad.com/' },
  { slug: 'barocredit', name: '바로크레디트', short: 'BARO', sector: '민간', role: 'UI/UX PL', contribution: 100, certified: false, url: 'https://www.barocredit.com/' },
  { slug: 'moducoding', name: '휴넷 모두의코딩', short: '모두의코딩', sector: '민간', role: '퍼블리싱', contribution: 100, certified: false, url: 'https://www.moducoding.com/' },
]

export const stats = {
  total: projects.length,
  certified: projects.filter(p => p.certified).length,
  pl: projects.filter(p => p.role === 'UI/UX PL').length,
  public: projects.filter(p => p.sector === '공공').length,
  private: projects.filter(p => p.sector === '민간').length,
}

export const featured = projects.filter(p => p.featured)
export const findProject = (slug?: string) => projects.find(p => p.slug === slug)
export const metaLine = (p: Project) => `${p.sector} · ${p.role} · 기여도 ${p.contribution}%`
