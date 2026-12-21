# 개발 미션 관리 서비스 (React Mission Manager)

개발 목표와 학습 미션을 체계적으로 등록하고 관리할 수 있는 반응형 웹 애플리케이션입니다.

React 기반 SPA(Single Page Application)로 개발했으며, Supabase를 활용해 사용자 인증과 데이터베이스를 연동했습니다. PC와 모바일 환경 모두에서 이용할 수 있도록 반응형 UI를 적용했습니다.

## 1. 서비스 접속

**배포 사이트 (PC / 모바일 공통)**

https://react-mission-manager.vercel.app/

PC와 스마트폰의 웹 브라우저에서 위 주소로 접속할 수 있습니다.

**GitHub 저장소**

https://github.com/ksdevl/REACT-MISSION-MANAGER

## 2. 프로젝트 소개

개발 과정에서 발생하는 다양한 학습 목표와 프로젝트 미션을 한곳에서 관리할 수 있도록 제작한 서비스입니다.

사용자는 회원가입 및 로그인을 통해 개인 계정으로 접속하고, 자신의 미션을 등록하거나 수정·삭제할 수 있습니다.

### 개발 목적

- React 컴포넌트 기반의 프론트엔드 개발 경험
- React Router를 활용한 SPA 라우팅 구현
- Hooks와 Context API를 활용한 상태 관리
- Supabase를 활용한 인증 및 데이터베이스 연동
- 비동기 데이터 처리와 예외 상황 관리
- 반응형 웹 디자인 및 실제 모바일 환경 테스트
- Vercel을 이용한 서비스 배포

## 3. 기술 스택

| 구분 | 기술 |
|---|---|
| Frontend | React |
| 개발 환경 | Vite |
| 언어 | JavaScript |
| 라우팅 | React Router DOM |
| 상태 관리 | React Hooks, Context API |
| Backend / BaaS | Supabase |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| Styling | CSS |
| Code Quality | ESLint |
| Version Control | Git, GitHub |
| Deployment | Vercel |

## 4. 주요 기능

### 4.1 회원 인증

- 회원가입 및 로그인
- Supabase 이메일 인증 연동
- 로그인 상태 관리
- 인증된 사용자 전용 페이지 접근 제어

### 4.2 미션 관리 (CRUD)

- 새로운 개발 미션 등록
- 미션 목록 조회
- 미션 상세 정보 확인
- 기존 미션 수정
- 미션 삭제

### 4.3 검색 및 필터

- 미션 검색
- 조건별 미션 필터링
- 미션 목록 관리

### 4.4 사용자 인터페이스

- 반응형 레이아웃
- PC 및 모바일 화면 지원
- 사용자 작업 결과에 따른 성공·실패 알림
- 직관적인 페이지 이동 및 메뉴 구성

### 4.5 데이터 보안

- Supabase RLS(Row Level Security) 활성화
- 로그인 사용자 대상 접근 정책
- `auth.uid()`와 `user_id`를 활용한 사용자별 데이터 접근 제한
- SELECT, INSERT, UPDATE, DELETE 정책 확인

## 5. 프로젝트 구조

```text
src/
├── assets/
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

## 6. 설치 및 실행 방법

### 6.1 저장소 복제

```bash
git clone https://github.com/ksdevl/REACT-MISSION-MANAGER.git
```

### 6.2 프로젝트 폴더 이동

```bash
cd REACT-MISSION-MANAGER
```

### 6.3 패키지 설치

```bash
npm install
```

### 6.4 환경변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 다음 항목을 설정합니다.

```env
VITE_SUPABASE_URL=본인의_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY=본인의_SUPABASE_PUBLISHABLE_KEY
```

실제 Supabase 프로젝트의 URL과 Publishable Key를 입력해야 합니다.

주의: `.env` 파일에는 개인 프로젝트 설정값이 포함되므로 GitHub에 업로드하지 않습니다.

### 6.5 개발 서버 실행

```bash
npm run dev
```

브라우저에서 다음 주소로 접속합니다.

```text
http://localhost:5173/
```

### 6.6 코드 검사 및 빌드

```bash
npm run lint
npm run build
```

현재 개발 환경에서 ESLint 검사와 프로덕션 빌드가 정상적으로 완료되는 것을 확인했습니다.

## 7. 데이터베이스 및 보안

Supabase PostgreSQL 데이터베이스를 사용합니다.

주요 테이블:
- `items`: 개발 미션 데이터 관리

보안 설정:
- RLS 활성화 확인
- 로그인 사용자(`authenticated`) 대상 정책 확인
- 사용자 ID(`auth.uid()`) 기반 데이터 접근 조건 확인
- 미션 조회, 등록, 수정, 삭제 정책 확인

## 8. 반응형 지원

PC와 모바일 브라우저에서 동일한 배포 주소로 접속할 수 있습니다.

| 환경 | 접속 주소 |
|---|---|
| PC | https://react-mission-manager.vercel.app/ |
| 모바일 | https://react-mission-manager.vercel.app/ |
| 로컬 개발 | http://localhost:5173/ |

## 9. 배포

- GitHub 저장소와 Vercel 연동
- Vite 기반 프로젝트 빌드
- Vercel을 통한 배포
- Supabase 환경변수 설정
- 실제 배포 사이트의 PC 및 갤럭시 모바일 접속 확인

## 10. 향후 개선 사항

- 미션 마감일 및 일정 관리
- 우선순위 설정
- 미션 진행률 시각화
- 대시보드 통계 기능 강화
- 사용자 경험 및 접근성 개선

---
