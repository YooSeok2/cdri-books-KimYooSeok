# CERTICOS BOOKS

카카오 도서 검색 API를 이용한 도서 검색 / 찜하기 웹입니다.

## 1. 프로젝트 개요

- 전체 검색: 검색어 입력 후 Enter
- 상세 검색: 제목 / 저자명 / 출판사 중 선택해서 검색 (PC는 팝오버, 모바일은 바텀시트)
- 검색 기록: 최대 8개, 중복은 맨 앞으로, 개별 삭제, 브라우저를 다시 열어도 유지
- 검색 결과: 페이지당 10개, 번호형 페이지네이션, 상세보기(아코디언), 구매하기(새 탭)
- 찜하기: 목록 표지 오른쪽 위 하트로 찜/해제, 찜한 시점의 책 정보를 저장
- 내가 찜한 책: 최근 찜한 순서, 페이지당 10개
- 반응형: 콘텐츠 최대 폭 887px, 768px 미만에서는 세로 배치 + 하단 탭바

## 2. 실행 방법 및 환경 설정

- Node.js 20.9 이상
- yarn 1.22

메일로 전달드린 `.env` 파일을 프로젝트 루트에 넣은 뒤 실행해주세요.

```bash
yarn install
yarn dev      # 개발 서버 (http://localhost:3000)
yarn build    # 프로덕션 빌드
yarn start    # 빌드 결과 실행
yarn lint
yarn format
```

`.env`는 깃에 올리지 않았고 `.env.example`만 있습니다.

## 3. 폴더 구조 및 주요 코드 설명

```
src
├── app            라우트 (search, wishlist, api/books, layout, Providers)
├── containers     페이지 조립 (SearchView, WishlistView)
├── features
│   ├── book       책 타입, API 호출, 책 리스트/가격/찜 버튼
│   ├── search     검색창, 검색 기록, 상세 검색, 검색 결과
│   └── wishlist   찜 목록 조회
├── shared         공통 컴포넌트 (Button, Popover, BottomSheet, Pagination 등)
├── redux          store, 찜/검색 기록 slice, localStorage 저장
├── lib            fetch 래퍼, Service 기반 클래스
├── hooks          useMediaQuery
└── utils/common   cn, 페이지 계산, localStorage 읽기/쓰기 등
```

- import 방향은 app → containers → features → shared/redux/lib/utils 입니다.
- feature끼리는 search → book, wishlist → book만 씁니다. book은 다른 feature를 import하지 않습니다.

### API 호출

```
브라우저 → /api/books (Route Handler) → 카카오 도서 검색 API
```

- 브라우저는 `/api/books`만 호출하고, 카카오 API 키는 서버에서만 씁니다.
- `app/api/books/route.ts`: 파라미터 검증 후 상태 코드로 응답 (400 잘못된 입력, 500 키 없음, 502 카카오 오류, 504 5초 초과)
- `features/book/server/kakaoBookApi.ts`: 카카오 호출, 5초 타임아웃, 응답을 `Book` 타입으로 변환 (`sale_price: -1` → `null` 등). 화면 코드는 카카오 원본 필드를 모릅니다.
- `lib/http.ts`: fetch 래퍼. 2xx가 아니면 `ApiError`를 던져서 에러와 결과 0건을 구분합니다.

### 상태 관리

- 검색 조건: URL (`/search?query=&target=&page=`)
- 검색 결과: TanStack Query
- 찜, 검색 기록: Redux + localStorage
- 아코디언 열림, 입력 중인 값: 컴포넌트 state

### 그 외 주요 파일

- `features/book/service/useBookService.ts`: 검색 조회 훅. 같은 검색의 페이지 이동은 이전 결과를 흐리게 유지하고 새 검색은 스켈레톤
- `features/search/utils/searchUrl.ts`: URL ↔ 검색 조건 변환
- `redux/persistence.ts`: 찜/기록이 바뀔 때 localStorage에 저장하는 미들웨어, 저장된 값 형식 검사
- `redux/StoreProvider.tsx`: 마운트 후 localStorage 값 복원, 다른 탭 변경 반영
- `features/book/utils/price.ts`: 할인 판단(판매가 > 0 이고 판매가 < 정가)과 가격 표시
- `utils/common/pagination.ts`: 전체 페이지 수, 페이지 번호와 … 배치

## 4. 라이브러리 선택 이유

- **Next.js 16 (App Router)**: Route Handler로 API 키를 서버에만 둘 수 있어서 별도 서버 없이 키를 숨길 수 있었습니다.
- **React 19, TypeScript**
- **TanStack Query**: 검색 조건별 캐시, 요청 취소, 이전 페이지 데이터 유지를 직접 만들지 않으려고 썼습니다. useEffect로 하면 늦게 온 응답 처리 같은 걸 직접 신경 써야 합니다.
- **Redux Toolkit**: 찜과 검색 기록을 여러 화면에서 같이 쓰고, 변경될 때 미들웨어 한 곳에서 localStorage에 저장하려고 썼습니다. Zustand도 고려했는데 내장 persist를 쓰면 복원 시점이나 탭 동기화를 직접 다루기 어려워서 Redux로 했습니다. 저장할 slice가 2개뿐이라 redux-persist는 쓰지 않았습니다.
- **fetch**: axios 대신 내장 fetch를 썼습니다. 인터셉터가 필요 없는 규모라 간단한 래퍼(`lib/http.ts`)로 충분했습니다.
- **Tailwind CSS 4**: 색, 글자 크기, 간격을 `@theme` 토큰으로 정해두고 그것만 쓰도록 했습니다.
- **cva, clsx, tailwind-merge**: Button, Txt처럼 변형이 있는 컴포넌트만 cva를 쓰고, 클래스 병합은 `cn()`으로 통일했습니다.
- **Pretendard**: 한글 폰트. dynamic subset으로 필요한 글자만 받습니다.
- **SVGR**: 아이콘을 컴포넌트로 쓰고 `currentColor`로 색을 바꾸려고 썼습니다.

UI 라이브러리는 쓰지 않았고, 바텀시트는 브라우저 기본 `<dialog>`로 만들었습니다.

## 5. 강조하고 싶은 기능

### URL로 검색 상태 관리

검색어, 검색 대상, 페이지를 컴포넌트 state나 Redux에 두지 않고 URL(`/search?query=&target=&page=`)에만 두었습니다.

- 새로고침하거나 뒤로가기로 돌아와도 같은 검색 결과가 나오고, 주소를 복사해서 열어도 같은 결과가 나옵니다.
- 찜 페이지에 갔다가 `도서 검색` 탭을 누르면 마지막으로 보던 검색 주소로 돌아갑니다. (마지막 검색 주소만 sessionStorage에 기억)
- URL에는 검색이 하나만 들어가니까 전체 검색과 상세 검색이 동시에 걸릴 수 없습니다. 상세 검색을 하면 URL에 `target`이 생겨서 전체 검색창이 비고, 전체 검색을 하면 `target`이 빠져서 상세 검색 폼이 초기값으로 열립니다. 두 입력칸을 서로 지우는 코드는 따로 없습니다.
- 검색 결과는 URL 값(검색어, 대상, 페이지)을 키로 TanStack Query에 캐시됩니다. 검색을 빠르게 바꿔도 이전 응답은 이전 키에 저장되기 때문에 지금 결과를 덮어쓰지 않습니다.
- 카카오는 결과보다 큰 페이지를 요청해도 에러 없이 1페이지 결과를 돌려줘서, 응답을 받은 뒤 전체 페이지 수를 넘으면 마지막 페이지로 URL을 고치도록 했습니다.
