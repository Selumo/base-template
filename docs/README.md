# Service Base Template 문서 허브 (`docs/`)

여러 서비스를 빠르게 기획·디자인·개발·배포하고, 성장 시 **백엔드(Hono) 독립 분리**와 **Expo 네이티브 앱 확장**까지 코드 재작성 없이 이어갈 수 있도록 설계된 `pnpm workspace` 풀스택 베이스 템플릿 가이드입니다.

---

## 문서 목차

| 영역 | 문서 경로 | 다루는 내용 |
| :--- | :--- | :--- |
| **기획 문서화 (PEV × PM)** | [planning/README.md](./planning/README.md) | AI 플래닝(PEV) × 시니어 PM 기획 플로우, 6종 기획 템플릿 (`_templates/`) |
| **아키텍처** | [architecture/overview.md](./architecture/overview.md) | 모노레포 경계, Hono 분리 전략, FSD + `steiger`, Expo 확장 구조 |
| **UI / UX & 디자인** | [ui-ux/design-system.md](./ui-ux/design-system.md) | Storybook 우선 개발, tweakcn 42종 컬러, 8종 폰트, 195+ 컴포넌트, 10종 레이아웃, 3대 아이콘, 모션 그래픽 |
| **백엔드 & DB** | [backend-db/api-and-database.md](./backend-db/api-and-database.md) | Hono API, Google 소셜 로그인(Better Auth), 로컬 libSQL → Turso, n8n/MCP 자동화 |
| **배포 · SEO · 운영** | [operations/deploy-seo-tools.md](./operations/deploy-seo-tools.md) | Vercel + Coolify Docker, SEO/GEO/AEO/OG, GlitchTip·Umami·Metabase·Chatwoot, CI & 보안 |
| **AI 에이전트 하네스** | [ai-agents/agent-setup.md](./ai-agents/agent-setup.md) | `AGENTS.md` · `CLAUDE.md` · `.agent/` 공용 셋팅, 추천 오픈소스 AI 하네스 스킬 |

---

## 새 서비스 시작 체크리스트 (5분 셋업)

1. **환경변수 준비:** `cp .env.example .env` 후 Google OAuth / Turso / 서브 툴 키 입력
2. **디자인 먼저 확정:** `pnpm storybook` 실행 → 레퍼런스 기반으로 **42종 컬러 프리셋 × 8종 폰트 × 배치 블록** 결정
3. **메타데이터 교체:** `apps/web/src/shared/config/site.ts` 및 `apps/web/public/llms.txt`, `placeholder.svg`의 `TODO` 교체
4. **로컬 DB & 개발:** `pnpm db:push` → `pnpm dev`
5. **품질 & 보안 검증:** `pnpm format && pnpm check && pnpm audit`
