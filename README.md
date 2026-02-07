# Autonomous-PCC (Next.js)

YouTube 배경 자동재생(루프) + **전체 영상 보기** + **음소거 토글**이 포함된 Next.js 랜딩 페이지 템플릿입니다.

## 로컬 실행
```bash
npm install
npm run dev
```

## 빌드
```bash
npm run build
npm start
```

## Vercel 배포
- 이 프로젝트는 표준 Next.js 구조(app router)라서 그대로 import 해서 Deploy 하면 됩니다.
- 과거에 발생했던 `@react-three/drei` 버전 오류를 피하기 위해 3D 관련 패키지는 포함하지 않았습니다.
- Node 버전은 `.nvmrc`(20) 기준입니다.
