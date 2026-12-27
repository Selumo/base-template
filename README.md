# Service Base Template

다작(Multi-Service) 프로덕트 개발을 위한 `pnpm workspace` 모노레포 베이스 템플릿입니다.

## 포함된 풀스택 구성
- **Package Manager:** `pnpm` workspace 모노레포 (`apps/web`, 확장 슬롯 `apps/mobile`, `apps/api`)
- **Web:** Next.js 15 (App Router) + Tailwind CSS v4 + **FSD** (`views / widgets / features / entities / shared`)
- **Design System & Storybook:** Pretendard + 5종 멀티 컬러 프리셋(`themes.css`) + shadcn/ui + 커스텀 UI 카탈로그(Origin UI / Dice UI / Magic UI 스타일) + **11종 통상 배치 Blocks**
- **Backend:** **Hono** (`packages/api`, Next.js 의존성 0%) + **Better Auth (Google 소셜 로그인 전용)** + `requireAuth` 미들웨어 + `/api/health` + `/api/internal/*` (n8n / MCP 연동)
- **Database:** Drizzle ORM + `@libsql/client` (로컬 `file:./local.db` → 프로덕션 **Turso** 자동 전환)
- **SEO / GEO / AEO:** `site.ts` 중앙 메타데이터, `robots.ts` (AI 크롤러 정책), `sitemap.ts`, `public/llms.txt` & `llms-full.txt`, `JSON-LD` (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`)
- **Observability · Analytics · CS:** **GlitchTip** (프론트/API 에러 리포팅), **Umami** (웹 분석), **Metabase** (BI 임베드), **Chatwoot** (CS 라이브 채팅) — `.env` 값만 넣으면 자동 활성화
- **CI (초고속 도구 체인):** **`oxfmt`** + **`oxlint`** + **`tsgo`** (`@typescript/native-preview`) + `.github/workflows/ci.yml`
- **Deploy:** Vercel (프로덕션) + Coolify Docker (`docker/Dockerfile.web`)

## 빠른 시작

```bash
cp .env.example .env
pnpm install

# 1. Storybook 먼저 열어서 컬러 프리셋 & 블록 배치 확인
pnpm storybook

# 2. 로컬 libSQL DB 스키마 반영
pnpm db:push

# 3. 개발 서버 실행 (Next.js + Hono)
pnpm dev

# 4. CI 검증 (oxfmt + oxlint + tsgo)
pnpm check
```
