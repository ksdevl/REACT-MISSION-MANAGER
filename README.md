
# 개발 미션 관리 서비스

## 1. 프로젝트 소개

개발 학습 과정에서 수행하는 미션을 등록하고
진행 상태와 우선순위를 관리하는 웹 서비스입니다.

## 2. 개발 목적

- React 컴포넌트 구조 학습
- React Hooks 활용
- Context API를 이용한 전역 상태 관리
- Supabase를 활용한 데이터베이스 연동
- 사용자 인증 및 권한 관리
- Vercel을 통한 웹 배포

## 3. 기술 스택

- React
- Vite
- JavaScript
- React Router
- Supabase
- PostgreSQL
- CSS
- Git / GitHub
- Vercel

## 4. 주요 기능

- 회원가입 및 로그인
- 사용자별 미션 관리
- 미션 등록 / 조회 / 수정 / 삭제
- 미션 검색 및 필터
- 진행 상태별 통계
- 사용자 프로필
- 반응형 화면

## 5. 프로젝트 구조

```text
src/
├── components/
│   ├── common/
│   ├── items/
│   └── layout/
├── contexts/
├── hooks/
├── lib/
├── pages/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 6. 설치 및 실행

```bash
npm install
npm run dev
```

## 7. 환경변수 설정

프로젝트 루트에 `.env` 파일을 생성합니다.

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

## 8. 데이터베이스

Supabase PostgreSQL을 사용합니다.

주요 테이블:
- items

사용자별 데이터 접근은 RLS 정책으로 제한합니다.

## 9. 화면 구성

- 대시보드
- 로그인 및 회원가입
- 미션 목록
- 미션 상세
- 미션 등록 및 수정
- 프로필

## 10. 향후 개선 사항

- 미션 마감일
- 진행률 시각화
- 카테고리 확장
- 알림 기능 개선
