# 이한솔 포트폴리오

백엔드 개발자 이한솔의 경력, 기술 스택, 프로젝트를 소개하는 포트폴리오 웹사이트입니다.

**배포 주소:** https://portfolio-21-sol-s-projects.vercel.app

## 주요 내용

- **경력 / 학력**: 재직 이력과 담당 업무 (`src/data/profile.js`)
- **기술 스택**: 분야별 사용 기술 소개 (`src/data/skills.js`)
- **프로젝트**: 프로젝트별 설명, 설계 포인트, 아키텍처 다이어그램 (`src/data/projects.js`)

화면에 표시되는 내용은 `src/data/` 아래 데이터 파일만 수정하면 반영됩니다.

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| UI | React 19 |
| 빌드 도구 | Vite |
| 스타일 | Tailwind CSS, PostCSS, Autoprefixer |
| 아이콘 | react-icons, Tabler Icons |
| 코드 품질 | ESLint |
| 배포 | Vercel |

## 실행 방법

Node.js(LTS 버전 권장)와 npm이 필요합니다.

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (기본 http://localhost:5173)
npm run dev

# 프로덕션 빌드 (결과물: dist/)
npm run build

# 빌드 결과 미리보기
npm run preview

# 린트 검사
npm run lint
```

## 프로젝트 구조

```
├── index.html          # 진입 HTML (메타 태그 포함)
├── public/             # 정적 파일 (favicon 등)
└── src/
    ├── App.jsx         # 페이지 구성
    ├── main.jsx        # React 진입점
    ├── assets/         # 프로필 이미지, 아키텍처 다이어그램
    └── data/           # 경력·기술·프로젝트 데이터
```
