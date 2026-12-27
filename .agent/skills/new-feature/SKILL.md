---
name: new-feature
description: 베이스 템플릿에서 새 기능을 DB -> Hono API -> Storybook UI -> FSD 화면 순으로 구현할 때 사용합니다.
---

# 새 기능 개발 표준 워크플로우

1. **DB 스키마 (`packages/db/src/schema/`):** Drizzle SQLite/Turso 테이블을 정의하고 `pnpm db:push`로 로컬 `local.db`에 반영합니다.
2. **공용 스키마 (`packages/shared/src/schemas/`):** 요청/응답 Zod 스키마를 작성합니다.
3. **API 라우트 (`packages/api/src/routes/`):** Hono 라우터를 작성하고 `packages/api/src/index.ts`에 체이닝해 `AppType`을 자동 갱신합니다. (인증 필요 시 `requireAuth`, 자동화용이면 `/internal` + `internalKeyMiddleware`)
4. **UI & Storybook (`apps/web/src/widgets/` 또는 `features/`):** 기존 `shared/ui/primitives/`와 `widgets/layouts/`를 조합해 UI를 만들고 Storybook에서 컬러/다크모드를 확인합니다.
5. **화면 조립 (`apps/web/src/views/` & `src/app/`):** FSD `views/`에서 페이지를 조합하고 `src/app/`에서 라우트만 연결합니다.
6. **최종 검증:** `pnpm format && pnpm check`를 실행해 0 에러를 확인합니다.
