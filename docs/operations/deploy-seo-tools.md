# 배포 · SEO/GEO/AEO · 서브 툴 · CI 보안 (`docs/operations/`)

## 1. 하이브리드 배포 (Vercel 프로덕션 + Coolify Docker 테스트)

| 항목 | Vercel (프로덕션) | Coolify Docker (테스트 배포) |
| :--- | :--- | :--- |
| **설정 파일** | `apps/web/next.config.ts` | `docker/Dockerfile.web` (3단계 멀티스테이지) |
| **빌드 옵션** | `BUILD_STANDALONE="false"` | `BUILD_STANDALONE="true"` (`next/standalone`) |
| **헬스체크** | Vercel 자동 | `GET /api/health` (`HEALTHCHECK` 내장) |
| **DB 연결** | Turso 프로덕션 DB | Turso 스테이징 DB 또는 Docker Volume SQLite |

---

## 2. SEO · GEO · AEO · OpenGraph 셋팅
새 프로젝트 시작 시 **`apps/web/src/shared/config/site.ts`** 한 파일만 수정하면 아래 전체에 자동 반영됩니다.
- **SEO & OpenGraph (`apps/web/src/app/layout.tsx`):** `metadataBase`, `title.template`, `openGraph` (`1200x630` 규격 주석 포함), `twitter`, `canonical`, `verification`
- **AI 크롤러 정책 (`apps/web/src/app/robots.ts`):** `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended` 명시적 허용 및 `/llms.txt` 안내
- **사이트맵 (`apps/web/src/app/sitemap.ts`):** 정적/동적 DB 라우트 확장 예시 주석 포함
- **GEO / AEO (`public/llms.txt`, `public/llms-full.txt`, `shared/seo/json-ld.tsx`):** AI 검색엔진 인용용 컨텍스트 파일 + `Organization`, `WebSite`, `SoftwareApplication`, `FAQPage` JSON-LD

---

## 3. 서브 툴 통합 (`.env` 값만 넣으면 자동 활성화)
- **GlitchTip (에러 트래킹):**
  - 프론트: `apps/web/src/shared/integrations/glitchtip.ts` + `app/error.tsx`
  - 백엔드: `packages/api/src/lib/glitchtip.ts` (`app.onError` 자동 리포팅)
- **Umami (웹 분석):** `apps/web/src/shared/integrations/umami.tsx` (`UmamiAnalytics` + `trackUmamiEvent`)
- **Chatwoot (CS 라이브 채팅):** `apps/web/src/shared/integrations/chatwoot.tsx` (`ChatwootWidget` + `identifyChatwootUser`)
- **Metabase (BI 대시보드 임베드):** `apps/web/src/shared/integrations/metabase.tsx` (`MetabaseEmbed` + JWT 서명 연동 TODO)

---

## 4. 초고속 CI & 패키지 보안검사 (`.github/workflows/ci.yml`)
1. **포맷팅 (`oxfmt`):** `pnpm format:check` (300+ 파일 ~25ms)
2. **린트 (`oxlint`):** `pnpm lint` (158 룰 ~200ms)
3. **FSD 아키텍처 검사 (`steiger`):** `pnpm lint:fsd` (레이어 역참조·크로스 슬라이스 차단)
4. **타입체크 (`tsgo` / `@typescript/native-preview`):** `pnpm typecheck` (전 5개 패키지 ~1초대)
5. **보안검사 (`security` job + `dependabot.yml`):**
   - `pnpm audit --audit-level=high` (High/Critical CVE 차단)
   - `actions/dependency-review-action@v4` (PR 신규 의존성 취약점·라이선스 검사)
   - 매주 월요일 00:00 UTC 정기 보안 스캔
