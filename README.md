# React Mission Manager

React와 Supabase를 활용하여 개발 미션을 등록하고 관리할 수 있는 반응형 웹 애플리케이션으로, 회원가입 및 로그인을 통해 사용자별 미션을 관리하고, 미션의 등록·조회·수정·삭제와 진행 상태를 확인할 수 있다.

## 1. 프로젝트 정보

| 항목 | 내용 |
|---|---|
| 프로젝트명 | React Mission Manager |
| 프로젝트 유형 | React SPA |
| 주요 목적 | 개발 미션 관리 서비스 구현 |
| 배포 주소 | https://react-mission-manager.vercel.app/ |
| GitHub | https://github.com/ksdevl/REACT-MISSION-MANAGER |
| 데이터베이스 | Supabase |
| 배포 플랫폼 | Vercel |

## 2. 프로젝트 소개

React Mission Manager는 개인별 개발 미션을 체계적으로 관리하기 위한 웹 서비스로, 사용자는 회원가입 및 로그인을 통해 서비스를 이용할 수 있으며, 미션을 생성하고 진행 상태를 변경하거나 기존 미션을 수정 및 삭제할 수 있다.

단순한 화면 구현을 넘어 React의 컴포넌트 구조, Hooks, Context API, 라우팅, 비동기 데이터 처리 및 외부 데이터베이스 연동을 학습하는 것을 목표로 개발했다.

## 3. 기술 스택

| 구분 | 기술 | 활용 목적 |
|---|---|---|
| Frontend | React | 사용자 인터페이스 및 컴포넌트 구현 |
| Build Tool | Vite | 개발 서버 및 프로젝트 빌드 |
| Language | JavaScript (ES6+) | 애플리케이션 로직 구현 |
| Routing | React Router DOM | 페이지 이동 및 URL 관리 |
| State Management | React Hooks, Context API | 컴포넌트 및 전역 상태 관리 |
| Backend / Database | Supabase | 인증 및 데이터 저장 |
| Authentication | Supabase Auth | 회원가입 및 로그인 |
| Styling | CSS | 반응형 UI 및 화면 디자인 |
| Deployment | Vercel | 서비스 배포 |
| Version Control | Git / GitHub | 소스 코드 버전 관리 |

## 4. 주요 기능

### 4.1 회원 인증
- 회원가입 및 로그인
- 로그아웃
- 로그인 상태 확인
- 인증이 필요한 페이지 접근 제한
- 사용자별 데이터 관리

### 4.2 미션 관리 (CRUD)
- 미션 등록 (Create)
- 미션 목록 조회 (Read)
- 미션 상세 내용 조회 (Read)
- 미션 수정 (Update)
- 미션 삭제 (Delete)

### 4.3 미션 상태 관리
- 할 일 (Todo)
- 진행 중 (In Progress)
- 완료 (Done)
- 상태별 미션 확인 및 대시보드 통계 표시

### 4.4 검색 및 필터
- 미션 검색
- 진행 상태에 따른 필터링
- 조건에 맞는 미션 목록 표시

### 4.5 대시보드
- 전체 미션 수
- 할 일 미션 수
- 진행 중 미션 수
- 완료 미션 수
- 최근 등록된 미션 표시

### 4.6 사용자 경험 및 반응형 UI
- 데이터 로딩 상태 표시
- 데이터 조회 및 처리 오류 안내
- 데이터가 없을 때 빈 화면 안내
- 작업 성공 및 실패 알림
- 삭제 확인 모달
- PC 및 모바일 화면 대응

## 5. 프로젝트 폴더 구조

```text
react-mission-manager/
├── public/
│   └── images/
│       ├── mission-create.png
│       ├── mission-list.png
│       ├── mission-detail.png
│       ├── mission-update.png
│       └── mission-delete.png
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ErrorState.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── Notification.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── items/
│   │   │   ├── ItemCard.jsx
│   │   │   ├── ItemFilter.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   └── ItemList.jsx
│   │   │
│   │   └── layout/
│   │       ├── Footer.jsx
│   │       ├── Header.jsx
│   │       └── Layout.jsx
│   │
│   ├── contexts/
│   │   ├── AuthContext.jsx
│   │   └── NotificationContext.jsx
│   │
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useItems.js
│   │   ├── useItemDetail.js
│   │   └── useNotification.js
│   │
│   ├── lib/
│   │   └── supabase.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Profile.jsx
│   │   ├── ItemListPage.jsx
│   │   ├── ItemCreatePage.jsx
│   │   ├── ItemDetailPage.jsx
│   │   └── ItemEditPage.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .env
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

### 폴더별 역할

| 폴더 | 역할 |
|---|---|
| components/common | 버튼, 입력창, 로딩, 오류, 빈 상태 등 공통 UI |
| components/items | 미션 카드, 목록, 필터, 입력 폼 |
| components/layout | 헤더, 푸터, 공통 레이아웃 |
| contexts | 인증 및 알림 관련 전역 상태 관리 |
| hooks | 미션 데이터 처리 및 공통 로직 분리 |
| lib | Supabase 연결 설정 |
| pages | URL 경로에 대응하는 페이지 단위 화면 |
| assets | 애플리케이션에서 사용하는 정적 리소스 |
| public/images | README에 표시할 기능별 스크린샷 |

## 6. 컴포넌트 설계 및 분리 이유

컴포넌트는 기능과 역할에 따라 분리했다. 이를 통해 코드의 재사용성을 높이고, 화면별 수정이 다른 기능에 미치는 영향을 줄이도록 구성했다.

### 공통 컴포넌트 (Common)

| 컴포넌트 | 역할 |
|---|---|
| Button | 여러 화면에서 재사용하는 버튼 |
| ConfirmModal | 삭제 등 중요한 작업의 사용자 확인 |
| EmptyState | 표시할 데이터가 없을 때 안내 |
| ErrorState | 데이터 처리 오류 안내 |
| Input | 입력 필드 공통 UI |
| Loading | 데이터 로딩 상태 표시 |
| Notification | 작업 결과 알림 표시 |
| ProtectedRoute | 로그인 여부에 따른 페이지 접근 제어 |

### 미션 컴포넌트 (Items)

| 컴포넌트 | 역할 |
|---|---|
| ItemCard | 개별 미션 정보 표시 |
| ItemFilter | 검색 및 상태 필터 UI |
| ItemForm | 미션 등록 및 수정 입력 폼 |
| ItemList | 미션 목록 렌더링 |

### 레이아웃 컴포넌트 (Layout)

| 컴포넌트 | 역할 |
|---|---|
| Header | 상단 내비게이션 및 사용자 메뉴 |
| Footer | 하단 영역 |
| Layout | Header, Notification, 페이지 콘텐츠, Footer의 공통 배치 |

이처럼 화면의 구조를 담당하는 컴포넌트와 데이터 처리 로직을 분리하여 유지보수하기 쉬운 구조를 만들었다.

## 7. 페이지 및 라우팅 구조

React Router DOM을 사용하여 SPA(Single Page Application) 방식으로 페이지를 구성했다.

| 경로 | 페이지 | 역할 |
|---|---|---|
| `/` | Home | 메인 및 대시보드 |
| `/login` | Login | 로그인 |
| `/profile` | Profile | 사용자 프로필 |
| `/items` | ItemListPage | 미션 목록 |
| `/items/new` | ItemCreatePage | 미션 등록 |
| `/items/:id` | ItemDetailPage | 미션 상세 |
| `/items/:id/edit` | ItemEditPage | 미션 수정 |
| `*` | Not Found | 잘못된 경로 처리 |

페이지별 URL을 분리하면서도 전체 화면을 새로고침하지 않고 필요한 화면을 전환할 수 있도록 구현했다.

## 8. 상태 관리 및 Custom Hooks

### 8.1 Context API

여러 컴포넌트에서 공통으로 사용하는 상태는 Context API로 관리한다.

- AuthContext: 로그인 사용자 정보 및 인증 상태
- NotificationContext: 작업 결과 알림 상태

전역 상태를 Context로 관리하면 여러 단계의 컴포넌트에 동일한 데이터를 반복해서 전달하는 문제를 줄일 수 있다.

### 8.2 Custom Hooks

반복되는 데이터 처리 로직을 Custom Hook으로 분리했다.

| Hook | 역할 |
|---|---|
| useAuth | 인증 Context 접근 |
| useItems | 미션 목록 조회 및 CRUD 처리 |
| useItemDetail | 개별 미션 상세 데이터 조회 |
| useNotification | 알림 Context 접근 |

특히 `useItems`는 미션 데이터의 조회, 등록, 수정, 삭제 기능을 담당한다.

페이지 컴포넌트는 데이터 처리의 세부 구현을 직접 다루기보다 Hook을 호출하여 필요한 데이터를 사용하도록 구성했다.

## 9. React 상태 변경과 화면 렌더링

React에서는 상태(State)가 변경되면 해당 상태를 사용하는 컴포넌트가 다시 렌더링된다.

본 프로젝트의 미션 관리 흐름은 다음과 같다.

1. 사용자가 미션 등록, 수정, 삭제 등의 이벤트 발생
2. 이벤트 핸들러가 Custom Hook의 함수 호출
3. Hook에서 Supabase에 비동기 요청 전달
4. 요청 결과에 따라 `setItems` 등의 상태 변경 함수 실행
5. React가 변경된 상태를 기준으로 관련 컴포넌트를 다시 렌더링
6. 화면에 최신 미션 목록과 통계 반영

예를 들어 미션 등록이 성공하면 새로운 미션 데이터를 상태에 반영하고, 미션 목록과 대시보드가 변경된 데이터를 기준으로 다시 표시된다.

### 상태 변경 방식

| 작업 | 상태 업데이트 방식 |
|---|---|
| 미션 등록 | `setItems`를 통해 새로운 항목 추가 |
| 미션 수정 | `map`을 이용해 해당 항목 갱신 |
| 미션 삭제 | `filter`를 이용해 해당 항목 제거 |
| 검색 및 필터 | 현재 데이터와 필터 조건에 따라 화면 표시 |
| 인증 상태 변경 | AuthContext 상태 갱신 |

상태를 직접 수정하는 대신 React의 상태 변경 함수를 이용해 새로운 상태를 전달하도록 구성했다.


### 9.1 Props와 State의 차이

React에서 Props와 State는 컴포넌트의 데이터를 관리하는 핵심 개념이다.

**Props**는 부모 컴포넌트가 자식 컴포넌트에 전달하는 데이터와 함수이다.

이 프로젝트의 `ItemForm`은 다음 Props를 전달받는다.

| Props | 역할 |
|---|---|
| `onSubmit` | 폼 제출 시 부모 컴포넌트의 등록 또는 수정 함수 실행 |
| `initialData` | 수정 화면에서 기존 미션 데이터 전달 |
| `submitLabel` | 제출 버튼에 표시할 문구 전달 |

`ItemCreatePage`와 `ItemEditPage`는 동일한 `ItemForm`을 사용하지만 서로 다른 Props를 전달하여 등록과 수정 기능을 구분한다.

**State**는 컴포넌트 내부에서 관리하는 변경 가능한 데이터이다.

`ItemForm`에서는 다음 State를 관리한다.

- `title`: 미션 제목
- `description`: 상세 설명
- `category`: 카테고리
- `status`: 진행 상태
- `priority`: 우선순위
- `submitting`: 제출 진행 상태
- `error`: 오류 메시지

사용자가 입력값을 변경하면 State가 업데이트되고, React는 변경된 State를 기준으로 화면을 다시 렌더링한다.

| 구분 | Props | State |
|---|---|---|
| 데이터 전달 | 부모에서 자식으로 전달 | 컴포넌트 내부에서 관리 |
| 변경 방식 | 전달받은 값을 직접 변경하지 않음 | setter 함수를 통해 변경 |
| 목적 | 컴포넌트 간 데이터 전달 | 입력값과 화면 상태 관리 |

이처럼 Props로 컴포넌트 간 역할을 분리하고 State로 사용자 입력과 화면 상태를 관리했다.

## 10. useEffect와 비동기 데이터 처리

`useEffect`는 컴포넌트 렌더링 이후 외부 시스템과 동기화해야 할 작업을 처리하는 데 사용한다.

본 프로젝트에서는 인증 상태 확인 및 데이터 조회 등 필요한 작업에 활용했다.

예를 들어 미션 목록 페이지에서는 컴포넌트가 처음 화면에 나타났을 때 미션 데이터를 조회하고, 조회 결과에 따라 로딩 상태와 데이터 상태를 갱신한다.

비동기 데이터 처리 과정은 다음과 같다.

1. 데이터 조회 시작
2. Loading 상태 표시
3. Supabase 비동기 요청
4. 성공 시 데이터 상태 업데이트
5. 실패 시 Error 상태 업데이트
6. 요청 완료 후 Loading 상태 해제

이를 통해 사용자가 데이터를 기다리는 상황과 오류가 발생한 상황을 구분해서 확인할 수 있도록 했다.

## 11. 사용자 이벤트부터 화면 출력까지의 데이터 흐름

미션 등록을 예로 들면 다음과 같다.

```text
사용자
  |
  v
ItemForm
  |
  v
입력값 검증
  |
  v
등록 버튼 클릭
  |
  v
ItemCreatePage
  |
  v
useItems.createItem()
  |
  v
Supabase 데이터베이스
  |
  v
등록 결과 반환
  |
  v
setItems() 상태 업데이트
  |
  v
React 컴포넌트 재렌더링
  |
  v
최신 미션 목록 표시
```

이 구조를 통해 사용자 이벤트, 데이터 처리, 상태 변경, 화면 렌더링이 연결되는 React의 기본 동작 흐름을 구현했다.

## 12. Supabase 연동 및 데이터 보안

### Supabase를 선택한 이유

별도의 백엔드 서버를 직접 구축하지 않고도 인증, 데이터베이스, API 연동 기능을 사용할 수 있기 때문에 Supabase를 선택했다.

이를 통해 React 프런트엔드 개발에 집중하면서 실제 서비스에 필요한 사용자 인증과 데이터 저장 기능을 구현할 수 있었다.

### 주요 활용 기능

- Supabase Auth를 통한 이메일 기반 회원가입 및 로그인
- PostgreSQL 데이터베이스를 이용한 미션 데이터 저장
- Supabase JavaScript Client를 통한 데이터 CRUD
- 사용자 인증 정보를 기반으로 한 데이터 접근 제어

### 데이터 접근 제어

미션 데이터는 사용자별로 분리하여 관리하도록 구성했다.

Supabase의 Row Level Security(RLS)를 활성화하고 인증된 사용자의 식별 정보와 데이터의 `user_id`를 비교하는 정책을 적용했다.

이를 통해 사용자가 자신의 데이터에 접근하도록 제한하는 구조를 마련했다.

### 환경 변수

Supabase 연결 정보는 환경 변수로 관리한다.

`.env` 파일 예시:

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

실제 URL과 키는 개인 환경에 맞게 입력해야 한다.

`.env` 파일은 GitHub에 업로드하지 않도록 `.gitignore`에 등록했다.


### 12.5 Supabase 연동 과정에서 발생한 문제와 해결

**1. 이미 존재하는 테이블 문제**

Supabase SQL Editor에서 `items` 테이블 생성 SQL을 실행했을 때 다음 오류가 발생했다.

`relation "items" already exists`

확인 결과 `public.items` 테이블이 이미 존재했다. 따라서 테이블을 중복 생성하지 않고 Table Editor와 SQL 조회를 통해 기존 테이블을 확인한 뒤 그대로 사용했다.

**2. 사용자 데이터 접근 권한 설정**

사용자별 미션 데이터 접근을 관리하기 위해 `public.items` 테이블에 RLS(Row Level Security)를 활성화했다.

다음 네 가지 정책을 설정했다.

- SELECT: 인증된 사용자가 자신의 데이터 조회
- INSERT: 인증된 사용자가 자신의 사용자 ID로 데이터 등록
- UPDATE: 자신의 데이터만 수정
- DELETE: 자신의 데이터만 삭제

정책에서 `auth.uid()`와 `user_id`를 비교하여 사용자별 데이터 접근을 제한했다.

**3. 이메일 인증 설정**

Supabase Authentication에서 Email Provider를 활성화하고 회원가입 이메일 인증을 진행했다. 가입 후 인증 이메일을 확인하여 계정 인증이 완료되는지 테스트했다.

**4. 애플리케이션 연결 확인**

`.env` 파일에 다음 환경변수를 설정했다.

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

이후 애플리케이션의 Supabase 연결 테스트와 로그인 및 데이터 조회 기능을 확인했다.

연결 테스트에서 일시적으로 실패가 표시된 적이 있었으나, 이후 애플리케이션 접속과 로그인이 정상적으로 이루어지는 것을 확인했다. 일시적인 실패의 정확한 원인은 확인하지 못했다.

**5. 학습 결과**

이번 과정을 통해 데이터베이스 테이블 확인, RLS 정책 설정, 사용자 인증, 환경변수 관리 등 실제 서비스에 필요한 백엔드 연동 과정을 경험했다.

특히 인증된 사용자가 자신의 데이터에만 접근할 수 있도록 권한을 설정하는 것이 중요하다는 점을 학습했다.

## 13. 반응형 UI

PC와 모바일 환경에서 모두 사용할 수 있도록 반응형 레이아웃을 적용했다.

- 화면 크기에 따른 레이아웃 조정
- 모바일 환경에서의 메뉴 및 콘텐츠 배치
- 입력 폼과 버튼의 사용성 개선
- 작은 화면에서도 미션 목록과 상세 정보 확인 가능

PC와 모바일 모두 동일한 배포 주소를 통해 접속할 수 있다.

## 14. 실제 서비스 기능 테스트

배포된 서비스의 주요 미션 CRUD 기능을 확인할 수 있도록 기능별 화면을 캡처했다.

### 14.1 미션 등록

새로운 미션을 입력하고 등록하는 화면

![미션 등록](./public/images/mission-create.png)

### 14.2 미션 목록 조회

등록된 미션을 목록 형태로 확인하는 화면

![미션 목록](./public/images/mission-list.png)

### 14.3 미션 상세 조회

선택한 미션의 상세 내용을 확인하는 화면

![미션 상세](./public/images/mission-detail.png)

### 14.4 미션 수정

기존 미션의 내용을 수정하는 화면

![미션 수정](./public/images/mission-update.png)

### 14.5 미션 삭제

미션 삭제 기능을 확인하는 화면

![미션 삭제](./public/images/mission-delete.png)

## 15. 프로젝트 실행 방법

### 15.1 저장소 복제

```bash
git clone https://github.com/ksdevl/REACT-MISSION-MANAGER.git
```

### 15.2 프로젝트 폴더 이동

```bash
cd REACT-MISSION-MANAGER
```

### 15.3 패키지 설치

```bash
npm install
```

### 15.4 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 Supabase 연결 정보를 입력한다.

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

### 15.5 개발 서버 실행

```bash
npm run dev
```

브라우저에서 Vite가 안내하는 로컬 주소로 접속한다.

### 15.6 코드 검사 및 빌드

```bash
npm run lint
npm run build
```

## 16. 배포

Vercel을 이용하여 프로젝트를 배포했다.

GitHub 저장소와 Vercel 프로젝트를 연결하고, 환경 변수에 Supabase 연결 정보를 설정하여 배포 환경에서도 데이터베이스와 인증 기능을 사용할 수 있도록 구성했다.

- 서비스 URL: https://react-mission-manager.vercel.app/
- 소스 코드: https://github.com/ksdevl/REACT-MISSION-MANAGER
- 배포 플랫폼: Vercel

## 17. 개발 과정에서 학습한 내용

이번 프로젝트를 통해 다음 내용을 학습하고 적용했다.

1. React 컴포넌트 기반 UI 설계 및 재사용
2. Props와 State의 역할 및 데이터 전달 방식
3. useState와 useEffect를 이용한 상태 및 생명주기 관리
4. Context API를 활용한 전역 상태 관리
5. Custom Hooks를 통한 비즈니스 로직 분리
6. React Router DOM을 이용한 SPA 라우팅
7. 비동기 데이터 조회 및 CRUD 처리
8. Supabase Auth와 PostgreSQL 데이터베이스 연동
9. RLS를 이용한 사용자별 데이터 접근 제어
10. Vercel을 이용한 배포 및 GitHub 연동

## 18. 향후 개선 사항

- 미션 마감일 및 우선순위 기능 강화
- 미션별 진행률 표시
- 대시보드 통계 및 시각화 개선
- 사용자 프로필 관리 기능 확장
- 알림 기능 고도화
- 테스트 코드 및 자동화 테스트 추가

---
