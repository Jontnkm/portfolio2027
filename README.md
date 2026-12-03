# portfolio2027

김태형(웹 퍼블리셔 · UI 개발자) 포트폴리오. React + Vite + GSAP.

## 실행

```bash
npm install
npm run dev      # 터미널에 나오는 주소로 접속 (기본 http://localhost:5173/portfolio2027/)
npm run build    # 타입 검사 + dist/ 생성 (+ 404.html SPA 폴백)
npm run preview  # 빌드 결과 미리 보기
```

주소 끝의 `/portfolio2027/` 까지 붙여야 열립니다. 이미 개발 서버가 떠 있으면 Vite가 두 번째 실행을 막으니, 떠 있는 주소를 그대로 쓰세요.

## 내용 고치기

| 무엇 | 어디 |
| --- | --- |
| 이름 · 역할 · 이메일 · GitHub | `src/data/profile.ts` |
| 프로젝트 목록과 사례 원고 | `src/data/projects.ts` |
| 화면 캡처 | `src/assets/work/` |
| 공유 미리보기 이미지 | `public/og-image.png` (1200×630) |

### 프로젝트 (`src/data/projects.ts`)

| 필드 | 뜻 |
| --- | --- |
| `role` · `contribution` · `certified` · `sector` | 역할, 퍼블리싱 기여도(%), 인증마크 여부, 공공/민간 |
| `url` | 사이트 주소. 상세의 '바로가기' 링크 |
| `closed: true` | 서비스 종료. 링크 대신 '서비스 종료' 표시 |
| `featured: true` | 메인 '대표 작업'에 노출 (목록 순서대로) |
| `shots: false` | 캡처 영역을 숨기고 텍스트만 표시 |
| `summary` | 대표 카드와 상세 제목 아래 한두 문장 |
| `story.period` | 기간. 예) `'2023.06 ~ 2024.03'` |
| `story.team` | 팀 구성. 예) `'기획 2 · 디자인 2 · 퍼블리싱 3(PL) · 개발 5'` |
| `story.overview` · `story.roles` · `story.stack` | 개요, 맡은 일(목록), 사용 기술(목록) |

`story` 항목이 비어 있으면 상세 페이지에 '작성 가이드'가 보입니다.

메인과 소개, 접근성 페이지의 숫자(전체 프로젝트, 인증마크, PL, 기여도 100% 건수)와 `index.html` 설명 문구의 `{{stats.*}}`는 모두 이 파일에서 자동으로 계산합니다. 숫자를 직접 고칠 필요가 없습니다.

### 화면 캡처 (`src/assets/work/`)

`<slug>-<번호>.jpg` 이름으로 넣으면 자동으로 연결됩니다 (jpg / png / webp). 같은 이름으로 덮어쓰면 교체됩니다.

| 번호 | 자리 | 권장 |
| --- | --- | --- |
| `-1` | 상세 상단 큰 이미지, 대표 카드 썸네일, 목록 마우스오버 미리보기 | PC 첫 화면, 1920×960 |
| `-2` | 상세 갤러리 왼쪽 (PC 서브) | 세로로 긴 전체 페이지도 OK (위쪽부터 보임) |
| `-3` | 상세 갤러리 가운데 (PC 상세) | 〃 |
| `-4` | 상세 갤러리 휴대폰 틀 | 390×664 비율 (iPhone 13 화면) |

## 모션과 접근성

- 모든 GSAP 효과는 `useGSAP` + `MotionContext`로 관리합니다. 상단 '모션 끄기' 버튼이나 OS의 '움직임 줄이기' 설정이면 전부 정지합니다.
- 모션이 켜져 있으면 기본 마우스 커서 대신 커스텀 커서를 씁니다. 모션을 끄면 기본 커서로 돌아옵니다.
- 배경 오브젝트·커서·미리보기는 `aria-hidden`, 터치 기기에서는 숨김.

## 배포 (GitHub Pages)

`main`에 푸시하면 `.github/workflows/deploy.yml`이 빌드해서 배포합니다.
저장소 Settings → Pages → Source를 **GitHub Actions**로 한 번 설정해 주세요.
주소: `https://jontnkm.github.io/portfolio2027/`
