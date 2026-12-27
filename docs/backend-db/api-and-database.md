# 백엔드 · DB · 인증 · 자동화 (`docs/backend-db/`)

## 1. Hono 백엔드 (`packages/api`)
- **Next.js 의존성 0%:** 모든 라우트와 미들웨어는 Web Standard(`Request` / `Response`)와 Hono Context만 사용합니다.
- **마운트 위치 (초기 Vercel 배포):** `apps/web/src/app/api/[[...route]]/route.ts`에서 `hono/vercel`의 `handle(app)`으로 연결합니다.
- **기본 엔드포인트:**
  - `GET /api/health` — DB 연결(`SELECT 1`) 포함 헬스체크 (Coolify Docker Healthcheck 연동)
  - `GET / POST /api/auth/*` — Better Auth Google 소셜 로그인 핸들러
  - `GET /api/v1/me` — `requireAuth` 미들웨어 적용 예시 (로그인된 유저 정보 반환)
  - `GET /api/internal/ping`, `POST /api/internal/webhook` — n8n / MCP 외부 자동화 전용 (`internalKeyMiddleware`)

---

## 2. Google 소셜 로그인 전용 (`packages/api/src/auth/index.ts`)
- **라이브러리:** Better Auth + Drizzle SQLite/Turso 어댑터
- **제공자:** Google OAuth 전용 (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`)
- **웹 & Expo 공용:** 웹은 HttpOnly 쿠키, Expo 앱은 `Authorization: Bearer` 토큰으로 동일한 `requireAuth` 미들웨어를 통과합니다.

---

## 3. 데이터베이스: 로컬 libSQL → 프로덕션 Turso (`packages/db`)
- **ORM:** Drizzle ORM (`drizzle-orm`) + `@libsql/client`
- **자동 분기 (`packages/db/src/client.ts`):**
  - 로컬 개발: `DATABASE_URL="file:./local.db"`, `DATABASE_AUTH_TOKEN=""`
  - 프로덕션(Turso): `DATABASE_URL="libsql://<db-name>.turso.io"`, `DATABASE_AUTH_TOKEN="..."`
- **기본 스키마 (`packages/db/src/schema/auth.ts`):** `users`, `sessions`, `accounts`, `verifications`
- **주요 명령어:**
  - `pnpm db:push` — 로컬/개발 스키마 빠른 반영
  - `pnpm db:generate` / `pnpm db:migrate` — Turso 프로덕션 마이그레이션
  - `pnpm db:studio` — Drizzle Studio GUI 실행

---

## 4. 외부 자동화 연동 (n8n / MCP)
- 무거운 크론/큐를 앱 안에 두지 않고 `packages/api/src/routes/internal.ts`에 전용 엔드포인트를 둡니다.
- 인증 헤더: `x-api-key: <INTERNAL_API_KEY>` 또는 `Authorization: Bearer <INTERNAL_API_KEY>`
- n8n HTTP Request 노드나 MCP 예약작업이 이 엔드포인트를 호출해 배치/리포트/알림을 트리거합니다.
