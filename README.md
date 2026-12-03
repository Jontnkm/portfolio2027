# portfolio2027

김태형(웹 퍼블리셔 · UI 개발자) 포트폴리오. React + Vite + GSAP.

## 실행

```bash
npm install
npm run dev      # http://localhost:5173/portfolio2027/
npm run build    # 타입 검사 + dist/ 생성 (+ 404.html SPA 폴백)
```

## 내용 채우기

| 무엇 | 어디 |
| --- | --- |
| 이메일 · 이력서 링크 | `src/data/profile.ts` |
| 프로젝트 목록 · 사례 원고(`story`) | `src/data/projects.ts` |
| 공항철도(AREX) 실제 주소 | `src/data/projects.ts`의 `arex.url` |
| 화면 캡처 | `public/images/work/` 에 넣고 `Thumb`/`Shot`에 연결 |

사례 원고가 비어 있으면 상세 페이지에 '작성 가이드'가 보입니다.

## 모션과 접근성

- 모든 GSAP 효과는 `useGSAP` + `MotionContext`로 관리합니다. 상단 '모션 끄기' 버튼이나 OS의 '움직임 줄이기' 설정이면 전부 정지합니다.
- 배경 오브젝트·커서·미리보기는 `aria-hidden`, 터치 기기에서는 숨김.

## 배포 (GitHub Pages)

`main`에 푸시하면 `.github/workflows/deploy.yml`이 빌드해서 배포합니다.
저장소 Settings → Pages → Source를 **GitHub Actions**로 한 번 설정해 주세요.
주소: `https://jontnkm.github.io/portfolio2027/`
