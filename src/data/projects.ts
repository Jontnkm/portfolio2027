export type Project = {
  slug: string
  name: string
  short: string // 썸네일·도장에 쓰는 짧은 이름
  sector: '공공' | '민간'
  role: '퍼블리싱' | 'UI/UX PL'
  contribution: number // 퍼블리싱 기여도 %
  certified: boolean // 웹표준·웹접근성 인증마크
  url?: string
  /** true: 서비스가 종료돼 링크 대신 '서비스 종료'를 표시합니다. */
  closed?: boolean
  featured?: boolean
  /** false: 사이트에 접근할 수 없어 캡처 영역을 아예 숨기고 텍스트만 보여 줍니다. */
  shots?: false
  summary?: string
  /** 사례 상세 원고. 비어 있으면 '작성 가이드'가 보입니다. */
  story?: {
    period?: string
    team?: string
    overview?: string
    roles?: string[]
    stack?: string[]
  }
}

export const projects: Project[] = [
  {
    slug: 'spowell', name: '체육인복지지원포털', short: 'SPOWELL', sector: '공공', role: 'UI/UX PL', contribution: 100, certified: true,
    url: 'https://spowell.kspo.or.kr/', featured: true,
    summary: '국민체육진흥공단의 체육인 복지 플랫폼을 신규 구축부터 고도화까지 퍼블리싱 PL로 이끌었습니다. 공통 UI 패턴과 코드 컨벤션을 세우고, 대고객 화면과 대형 관리자 페이지 전체에서 웹접근성 품질인증마크를 받았습니다.',
    story: {
      period: '2024.11 ~ 2025.03 (신규 구축) · 2026.01 ~ 2026.04 (고도화)',
      overview: '국민체육진흥공단이 운영하는 체육인 대상 복지 플랫폼입니다. 신규 구축 단계에서 개발 초기부터 참여해 UI 기준을 세웠고, 이후 고도화 사업에서 레거시 코드를 정리해 모듈형 컴포넌트 구조로 확장했습니다.',
      roles: [
        '신규 구축: 퍼블리싱 PL로 공통 UI 패턴 라이브러리와 코드 컨벤션 수립',
        'Figma 디자인 컴포넌트를 SCSS 모듈에 대응시키는 작업 방식을 정하고, 기획·디자인·백엔드 사이의 소통 담당',
        '고도화: 기존 코드를 분석해 확장과 유지보수가 쉬운 모듈형 UI 컴포넌트 구조로 재설계',
        '통계 지표·정산 대시보드 등 데이터가 많은 대형 관리자 페이지 퍼블리싱 총괄',
        'KWCAG 기준 적용과 크로스 브라우징 검수로 웹접근성 품질인증마크 획득',
      ],
      team: '퍼블리싱 2명 (PL 본인 포함)',
      stack: ['HTML5', 'CSS3 (SCSS)', 'JavaScript (ES6+)', 'Figma', 'UI 패턴 라이브러리', '웹접근성 (KWCAG)'],
    },
  },
  {
    slug: 'adiga', name: '대학입시포털 ADIGA', short: 'ADIGA', sector: '공공', role: 'UI/UX PL', contribution: 100, certified: true,
    url: 'https://www.adiga.kr/', featured: true,
    summary: '한국대학교육협의회의 대입정보포털 구축에서 퍼블리싱 팀 5명을 이끌었습니다. 코드 컨벤션과 일정, QA 품질을 관리하고, 대학·학과 정보와 입시 데이터 화면의 웹표준화를 맡았습니다.',
    story: {
      period: '2023.06 ~ 2024.03',
      overview: '한국대학교육협의회가 운영하는 대입정보포털 "어디가"의 시스템 구축 프로젝트입니다. 수험생과 학부모가 대학·학과 정보와 입시 데이터를 조회하는 대규모 공공 교육 포털입니다.',
      roles: [
        '퍼블리싱 PL: 팀원 4명을 이끌며 코드 컨벤션 통일',
        '주간 단위 진척도 관리와 QA 산출물 품질 관리',
        '대학·학과 정보 조회 화면과 입시 데이터 그리드의 웹표준 마크업 구조 설계',
        '페이지 수가 많은 포털에 맞춘 마크업 구조 최적화',
      ],
      team: '퍼블리싱 5명 (PL 본인 포함)',
      stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Webpack', 'Git / SVN', 'UI 가이드라인'],
    },
  },
  {
    slug: 'kra', name: '한국마사회 기업홈페이지', short: 'KRA', sector: '공공', role: 'UI/UX PL', contribution: 100, certified: true,
    url: 'https://www.kra.co.kr/main.do', featured: true,
    summary: '리뉴얼된 한국마사회 공식 홈페이지의 웹접근성 검증을 맡았습니다. UI 구조를 진단해 시맨틱 마크업과 스크린리더 호환성을 보완하고, 웹접근성 품질인증마크를 받았습니다.',
    story: {
      period: '2025.03 ~ 2025.05',
      overview: '한국마사회 공식 홈페이지 리뉴얼에 맞춘 웹접근성 검증 사업입니다. 새로 만든 화면이 웹접근성 기준을 통과하도록 구조를 진단하고 고쳤습니다.',
      roles: [
        '리뉴얼 화면 UI 구조 진단과 시맨틱 마크업 보완',
        '스크린리더 호환성 작업 주도',
        '복잡한 인포그래픽과 동적 스크립트 요소의 키보드 접근성 개선',
        '크로스 브라우징 점검과 웹접근성 품질인증마크 획득',
      ],
      team: '퍼블리싱 2명 (PL 본인 포함)',
      stack: ['HTML5', 'CSS3 (SCSS)', 'JavaScript (ES6+)', 'Figma', 'UI 패턴 라이브러리', '웹접근성 (KWCAG)'],
    },
  },
  {
    slug: 'arex', name: '공항철도 예약시스템·홈페이지', short: 'AREX', sector: '공공', role: 'UI/UX PL', contribution: 100, certified: true, url: 'https://www.airportrailroad.com/intro', featured: true,
    summary: '공항철도 승차권 예약 시스템과 공식 홈페이지 구축에서 UI 개발을 전담했습니다. 좌석 선택과 결제 화면, 모바일 반응형과 웹뷰 대응을 맡고 웹접근성 품질인증마크를 받았습니다.',
    story: {
      period: '2025.05 ~ 2025.12',
      overview: '공항철도의 승차권 예약 시스템과 공식 홈페이지 구축 사업입니다. 이용객이 실시간으로 좌석을 고르고 결제하는 대국민 서비스입니다.',
      roles: [
        '실시간 좌석 선택·결제 과정 등 승차권 예약 시스템 UI 마크업과 스크립트 전담',
        '모바일 기기와 인앱 브라우저(웹뷰)를 고려한 미디어 쿼리 구조 설계',
        '크로스 브라우징 문제 해결',
        '웹접근성 품질인증마크 획득',
      ],
      team: '퍼블리싱 3명 (PL 본인 포함)',
      stack: ['HTML5', 'CSS3 (SCSS)', 'JavaScript (ES6+)', '반응형 웹', '크로스 브라우징'],
    },
  },
  {
    slug: 'nfa', name: '국민체력100 홈페이지·관리시스템', short: '국민체력100', sector: '공공', role: '퍼블리싱', contribution: 100, certified: true, url: 'https://nfa.kspo.or.kr/main.kspo',
    summary: '국민체력100 플랫폼 리뉴얼과 통합 관리 시스템 구축에서 관리자 페이지 퍼블리싱을 전담하고, 메인 사이트를 반응형으로 개편해 웹접근성 품질인증마크를 받았습니다.',
    story: {
      period: '2023.02 ~ 2023.04',
      overview: '국민체육진흥공단의 체력 측정·관리 서비스 국민체력100의 리뉴얼과 통합 관리 시스템 구축 사업입니다. 전국 체력인증센터와 본부가 함께 쓰는 관리자 페이지가 포함됐습니다.',
      roles: [
        '체력 측정 데이터 입력과 회원 관리용 관리자 페이지 UI 전체 퍼블리싱',
        '메인 사이트 모바일·태블릿·PC 반응형 중단점 정리',
        '웹접근성 품질인증마크 획득',
      ],
      team: '퍼블리싱 3명',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', '반응형 웹'],
    },
  },
  {
    slug: 'kspo', name: '국민체육진흥공단', short: 'KSPO', sector: '공공', role: '퍼블리싱', contribution: 80, certified: true, url: 'https://kspo.or.kr/kspo/main/main.do', featured: true,
    summary: '국민체육진흥공단 본부와 산하 16개 웹사이트의 운영·유지보수를 퍼블리싱 전담으로 맡았습니다. 매년 품질수준진단에 대응하고, 핵심 6개 사이트의 웹접근성 품질인증마크를 갱신했습니다.',
    story: {
      period: '2020.03 ~ 2022.12 (약 2년 9개월, 파견)',
      overview: '국민체육진흥공단 본부와 산하 기관 웹사이트 16곳을 통합 운영·유지보수한 파견 근무입니다.',
      roles: [
        '16개 사이트의 기존 코드 유지보수, 신규 이전 작업과 프로모션 페이지 개발',
        '한국문화정보원 품질수준진단 점검 항목 매년 대응·조치',
        '핵심 6개 사이트의 웹접근성 품질인증마크 매년 갱신',
      ],
      team: '퍼블리싱 3명',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', '웹표준·웹접근성'],
    },
  },
  // svoucher · sqms · cleansports: 국민체육진흥공단 산하 사이트. 기간은 경력기술서 [9] 파견 기간 기준(확인 필요).
  {
    slug: 'svoucher', name: '스포츠강좌이용권', short: '강좌이용권', sector: '공공', role: '퍼블리싱', contribution: 100, certified: true, url: 'https://svoucher.kspo.or.kr/main.do',
    summary: '취약계층 유·청소년의 스포츠강좌 수강료를 지원하는 국민체육진흥공단의 바우처 사이트입니다. 퍼블리싱을 전담하고 웹접근성 품질인증마크를 받았습니다.',
    story: {
      period: '2020.03 ~ 2022.12 (국민체육진흥공단 파견 기간)',
      overview: '기초생활수급가정 등 유·청소년에게 스포츠강좌이용권 카드를 지급해, 지정 시설의 강좌비를 지원하는 국민체육진흥기금 사업의 사이트입니다. 개인 수강신청·결제, 시설회원 가입·등록, 시군구 담당자 조회 등 대상자와 시설, 지자체가 함께 쓰는 서비스입니다.',
      roles: [
        '사용자 화면 퍼블리싱 전담 (기여도 100%)',
        '수강신청·결제, 시설회원 신청 등 신청 과정 화면 마크업',
        '웹표준·웹접근성 품질인증마크 획득',
      ],
      team: '퍼블리싱 3명',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', '웹표준·웹접근성'],
    },
  },
  {
    slug: 'sqms', name: '체육지도자연수', short: '지도자연수', sector: '공공', role: '퍼블리싱', contribution: 100, certified: true, url: 'https://sqms.kspo.or.kr/index.kspo',
    summary: '체육지도자 자격검정과 연수를 운영하는 국민체육진흥공단 사이트입니다. 퍼블리싱을 전담하고 웹접근성 품질인증마크를 받았습니다.',
    story: {
      period: '2020.03 ~ 2022.12 (국민체육진흥공단 파견 기간)',
      overview: '전문·생활·장애인·유소년·노인 스포츠지도사와 건강운동관리사 자격의 시험 안내부터 원서접수, 수수료 납부, 수험표 출력, 연수 등록, 자격증 발급·진위확인까지 한곳에서 처리하는 자격검정·연수 사이트입니다.',
      roles: [
        '사용자 화면 퍼블리싱 전담 (기여도 100%)',
        '자격등급별 안내, 원서접수, 자격증 발급 등 단계가 많은 화면 마크업',
        '웹표준·웹접근성 품질인증마크 획득',
      ],
      team: '퍼블리싱 3명',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', '웹표준·웹접근성'],
    },
  },
  {
    slug: 'cleansports', name: '불법스포츠토토신고센터', short: '클린스포츠', sector: '공공', role: '퍼블리싱', contribution: 100, certified: true, url: 'https://cleansports.kspo.or.kr/cleansports/main/main.do',
    summary: '불법 스포츠도박과 승부조작을 신고받는 국민체육진흥공단의 신고센터 사이트입니다. 퍼블리싱을 전담하고 웹접근성 품질인증마크를 받았습니다.',
    story: {
      period: '2020.03 ~ 2022.12 (국민체육진흥공단 파견 기간)',
      overview: '불법 스포츠도박 사이트와 행위자, 승부조작 같은 불법행위를 신고받아 공정한 스포츠 환경을 만들기 위해 운영되는 신고센터입니다. 신고 접수와 포상금 안내, 자료실과 소식을 제공합니다.',
      roles: [
        '사용자 화면 퍼블리싱 전담 (기여도 100%)',
        '신고하기, 포상금 안내, 게시판 등 화면 마크업',
        '웹표준·웹접근성 품질인증마크 획득',
      ],
      team: '퍼블리싱 3명',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', '웹표준·웹접근성'],
    },
  },
  // 렛츠런파크 3곳: 한국마사회 공원 사이트(park.kra.co.kr). 기간·팀은 확인 필요.
  {
    slug: 'letsrun-seoul', name: '렛츠런파크 서울', short: '렛츠런 서울', sector: '공공', role: 'UI/UX PL', contribution: 50, certified: true, url: 'https://park.kra.co.kr/main/seoul',
    summary: '한국마사회가 운영하는 경마공원 렛츠런파크 서울의 사이트입니다. 서울·제주·부산경남 공원 사이트를 함께 퍼블리싱하고 웹접근성 품질인증마크를 받았습니다.',
    story: {
      period: '2025.03 ~ 2025.05',
      overview: '경마 관람존, 벚꽃길로 알려진 가족공원존, 어린이 공간 포니랜드로 이루어진 가족형 테마공원 렛츠런파크 서울의 사이트입니다. 입장 안내, 공원 안내도, 체험·대관 신청, 말박물관 정보를 제공합니다.',
      roles: [
        '렛츠런파크 서울·제주·부산경남 사이트 공동 퍼블리싱 (기여도 50%)',
        '공원 안내, 체험·대관 신청, 공지사항 등 화면 마크업',
        '웹표준·웹접근성 품질인증마크 획득',
      ],
      team: '퍼블리싱 3명',
      stack: ['HTML5', 'CSS3 (SCSS)', 'JavaScript (ES6+)', 'Figma', 'UI 패턴 라이브러리', '웹접근성 (KWCAG)'],
    },
  },
  {
    slug: 'letsrun-jeju', name: '렛츠런파크 제주', short: '렛츠런 제주', sector: '공공', role: 'UI/UX PL', contribution: 50, certified: true, url: 'https://park.kra.co.kr/main/jeju',
    summary: '제주마 경마를 시행하는 렛츠런파크 제주의 사이트입니다. 서울·제주·부산경남 공원 사이트를 함께 퍼블리싱하고 웹접근성 품질인증마크를 받았습니다.',
    story: {
      period: '2025.03 ~ 2025.05',
      overview: '천연기념물 제주마로 경마를 시행하는 제주경마공원이자, 해피랜드·드림랜드·모험랜드로 구성된 가족공원 렛츠런파크 제주의 사이트입니다. 공원 소개와 추천 코스, 체험 안내를 제공합니다.',
      roles: [
        '렛츠런파크 서울·제주·부산경남 사이트 공동 퍼블리싱 (기여도 50%)',
        '공원 소개, 추천 코스, 체험 안내 등 화면 마크업',
        '웹표준·웹접근성 품질인증마크 획득',
      ],
      team: '퍼블리싱 3명',
      stack: ['HTML5', 'CSS3 (SCSS)', 'JavaScript (ES6+)', 'Figma', 'UI 패턴 라이브러리', '웹접근성 (KWCAG)'],
    },
  },
  {
    slug: 'letsrun-busan', name: '렛츠런파크 부산경남', short: '렛츠런 부경', sector: '공공', role: 'UI/UX PL', contribution: 50, certified: true, url: 'https://park.kra.co.kr/main/busan',
    summary: '국내 최대 규모 경마공원인 렛츠런파크 부산경남의 사이트입니다. 서울·제주·부산경남 공원 사이트를 함께 퍼블리싱하고 웹접근성 품질인증마크를 받았습니다.',
    story: {
      period: '2025.03 ~ 2025.05',
      overview: '2005년 개장한 국내 최대 규모의 경마공원으로, 경마 관람시설과 포니랜드, 생태공원 호스아일랜드, 숲놀이터 빅토빌리지 등 여섯 가지 테마 공간을 갖춘 렛츠런파크 부산경남의 사이트입니다.',
      roles: [
        '렛츠런파크 서울·제주·부산경남 사이트 공동 퍼블리싱 (기여도 50%)',
        '입장 안내, 테마파크 소개, 공지사항 등 화면 마크업',
        '웹표준·웹접근성 품질인증마크 획득',
      ],
      team: '퍼블리싱 3명',
      stack: ['HTML5', 'CSS3 (SCSS)', 'JavaScript (ES6+)', 'Figma', 'UI 패턴 라이브러리', '웹접근성 (KWCAG)'],
    },
  },
  {
    slug: 'btv', name: 'SK BTV우리동네광고', short: 'BTV', sector: '민간', role: 'UI/UX PL', contribution: 50, certified: false, closed: true, shots: false,
    summary: 'SK브로드밴드 Btv 우리동네광고 플랫폼 리뉴얼에서 퍼블리싱 파트를 총괄했습니다. 광고 상품을 보여 주는 동적 컴포넌트 구조와 SCSS 믹스인·변수 체계를 설계했습니다.',
    story: {
      period: '2024.08 ~ 2024.10',
      overview: 'SK브로드밴드의 지역 광고 서비스 Btv 우리동네광고 플랫폼의 UI/UX 개편 프로젝트입니다.',
      roles: [
        '퍼블리싱 PL로 리뉴얼 퍼블리싱 총괄과 레이아웃 설계',
        '광고 상품을 시각화하는 동적 컴포넌트 구조 설계',
        '유지보수 비용을 줄이는 SCSS 믹스인·변수 구조 도입',
      ],
      team: '퍼블리싱 2명 (PL 본인 포함)',
      stack: ['HTML5', 'CSS3 (SCSS)', 'JavaScript (ES6+)'],
    },
  },
  {
    slug: 'barocredit', name: '바로크레디트', short: 'BARO', sector: '민간', role: 'UI/UX PL', contribution: 100, certified: false, url: 'https://www.barocredit.com/',
    summary: '바로크레디트대부 공식 홈페이지 전면 개편에서 퍼블리싱 PL로 일정과 품질을 관리하고, 한도 조회·상품 신청 같은 다단계 입력 화면을 만들었습니다.',
    story: {
      period: '2024.04 ~ 2024.06',
      overview: '금융권 UI 기준을 따라야 하는 바로크레디트대부 공식 홈페이지의 전면 개편 사업입니다.',
      roles: [
        '퍼블리싱 PL로 개편 퍼블리싱 리드와 일정 관리',
        '한도 조회·금융 상품 신청 등 다단계 입력 화면 설계',
        '입력 단계 전환 인터랙션과 유효성 검사 UI 구현',
      ],
      team: '퍼블리싱 2명 (PL 본인 포함)',
      stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)'],
    },
  },
  // 서비스 종료(사이트 접속 불가). 서비스 설명은 공개 기사 기준.
  {
    slug: 'moducoding', name: '휴넷 모두의코딩', short: '모두의코딩', sector: '민간', role: '퍼블리싱', contribution: 100, certified: false, closed: true, shots: false,
    summary: '휴넷모두의코딩의 SW 개발 역량 교육 플랫폼 모두의코딩 사이트 퍼블리싱을 전담했습니다.',
    story: {
      overview: '기업교육 전문회사 휴넷 계열의 휴넷모두의코딩이 운영하는 코딩 교육 플랫폼입니다. SW 개발 역량 진단과 교육 서비스를 제공합니다.',
      roles: [
        '사용자 화면 퍼블리싱 전담 (기여도 100%)',
      ],
      team: '퍼블리싱 1명',
    },
  },
]

export const stats = {
  total: projects.length,
  certified: projects.filter(p => p.certified).length,
  pl: projects.filter(p => p.role === 'UI/UX PL').length,
  public: projects.filter(p => p.sector === '공공').length,
  private: projects.filter(p => p.sector === '민간').length,
  /** 퍼블리싱 기여도 100% 프로젝트 수 */
  full: projects.filter(p => p.contribution === 100).length,
}

export const featured = projects.filter(p => p.featured)

/** Projects with a detail page (linked from the work list). */
export const hasDetail = (p: Project) => Boolean(p.featured || p.story)

/** The next project with a detail page, in list order, wrapping around. */
export function nextProject(p: Project) {
  const start = projects.indexOf(p)
  for (let k = 1; k < projects.length; k++) {
    const q = projects[(start + k) % projects.length]
    if (hasDetail(q)) return q
  }
  return undefined
}
export const findProject = (slug?: string) => projects.find(p => p.slug === slug)
export const metaLine = (p: Project) => `${p.sector} · ${p.role} · 기여도 ${p.contribution}%`
