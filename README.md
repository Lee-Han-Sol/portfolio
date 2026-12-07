# 이한솔 포트폴리오

운영까지 고려하는 백엔드 개발자 이한솔의 경력과 프로젝트를 소개하는 포트폴리오 웹사이트입니다.

**배포 주소:** https://portfolio-21-sol-s-projects.vercel.app

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| UI | React |
| 빌드 도구 | Vite |
| 스타일 | Tailwind CSS |
| 배포 | Vercel |

## 섹션 구성

| 섹션 | 내용 | 데이터 위치 |
| --- | --- | --- |
| 소개 | 한 줄 소개와 경력, 짧은 자기소개 | `src/App.jsx`, `src/data/profile.js` |
| 프로젝트 | 프로젝트별 설명, 설계 포인트, 아키텍처 다이어그램 | `src/data/projects.js` |
| 기술스택 | 분야별 사용 기술 | `src/data/skills.js` |
| 연락처 | 연락 수단 안내 | `src/App.jsx` |

## 로컬 실행 방법

Node.js와 npm이 필요합니다.

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (기본 http://localhost:5173)
npm run dev

# 프로덕션 빌드 (결과물: dist/)
npm run build
```

## 프로젝트 구조

```
├── index.html          # 진입 HTML (description, Open Graph 메타 태그)
├── public/             # 정적 파일 (favicon, og-image)
└── src/
    ├── App.jsx         # 페이지 섹션 구성
    ├── main.jsx        # React 진입점
    ├── assets/         # 프로필 이미지, 아키텍처 다이어그램
    └── data/           # 경력·기술·프로젝트 데이터
```
