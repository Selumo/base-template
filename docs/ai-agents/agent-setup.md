# AI 에이전트 하네스 & 공용 스킬 셋팅 (`docs/ai-agents/`)

## 1. 멀티 에이전트 공용 구조 (`.agent/` 원본 + `.claude/` 심볼릭 링크)

```text
base-template/
├── AGENTS.md                         # 공용 프로젝트 지침 (Antigravity/Codex/Cursor/OpenCode)
├── CLAUDE.md                         # "@AGENTS.md" 참조 (Claude Code 자동 인식)
├── .agent/                           # 단일 원본 (Single Source of Truth)
│   ├── hooks/                        # Closed-Loop 자동화 훅 (PreToolUse / PostToolUse / Stop)
│   ├── rules/architecture.md         # 아키텍처·FSD·Hono·CI 필수 룰
│   └── skills/                       # 총 24개 스킬 (obra/superpowers + anthropics + 자체 실전 스킬)
└── .claude/
    ├── settings.json                 # Claude Code Hooks 연결 설정
    ├── rules  -> ../.agent/rules     # 심볼릭 링크
    └── skills -> ../.agent/skills    # 심볼릭 링크
```

## 1-1. Closed-Loop Lifecycle Hooks (`.agent/hooks/` + `.claude/settings.json`)
- **`PreToolUse` (`pre-tool-guard.mjs`):** `.env` 시크릿 파일 수정, `rm -rf /`, `git push --force`, `git reset --hard`, `DROP TABLE`, `turso db destroy`를 `exit 2`로 사전 차단
- **`PostToolUse` (`post-tool-format.mjs`):** `apps/` · `packages/` 파일 수정 직후 `oxfmt --write` 자동 포맷팅 (~20ms)
- **`Stop` (`stop-verify.mjs`):** 턴 종료 전 `pnpm check` (`oxfmt` · `oxlint` · `steiger` · `tsgo`) 실행 → 실패 시 `exit 2`로 종료를 막고 에러를 에이전트에 피드백 (무한 루프 방지: 최대 3회 재시도)

---

## 2. 현재 `.agent/skills/`에 설치된 전체 스킬 (24종)

### ① `obra/superpowers` 전체 (15종 — 개발 프로세스 & 품질 규율 하네스)
`brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development`, `dispatching-parallel-agents`, `test-driven-development`, `systematic-debugging`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`, `using-git-worktrees`, `finishing-a-development-branch`, `writing-skills`, `using-superpowers`, `diagnosing-superpowers`

### ② `anthropics/skills` 선별 (4종 — 공식 작업/도구 스킬)
`frontend-design`, `skill-creator`, `mcp-builder`, `webapp-testing`

### ③ 우리 프로젝트 맞춤 실전 스킬 (5종 — `selumo`/`hotfood`/`letscareer` 패턴 통합)
- `prd-maker`: 아이디어/피드백 → `docs/planning/<slug>/prd.md` 정리
- `ui-design`: 레퍼런스 → Storybook (`tweakcn` 42종 × 폰트 8종 × 레이아웃 10종 × 195+ 컴포넌트) 조립
- `new-feature`: DB(`packages/db`) → Hono API(`packages/api`) → Storybook → FSD 화면 조립
- `quality-check`: `oxfmt` + `oxlint` + `steiger`(FSD) + `tsgo` + `pnpm audit` 일괄 검증
- `seo-geo-aeo`: `site.ts`, OpenGraph, `robots.ts`, `sitemap.ts`, `llms.txt`, `JSON-LD` 배포 전 점검

---

## 3. 참고용 GitHub 상위 AI 하네스 레포지토리
- **[obra/superpowers](https://github.com/obra/superpowers)** (344k+ ⭐) — 본 템플릿 전체 탑재 완료
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** (329k+ ⭐) — 멀티 에이전트 하네스 최적화
- **[anthropics/skills](https://github.com/anthropics/skills)** (212k+ ⭐) — 본 템플릿 핵심 4종 탑재 완료
- **[gsd-build/get-shit-done](https://github.com/gsd-build/get-shit-done)** (63.9k+ ⭐) — 경량 스펙 주도 개발
- **[wshobson/agents](https://github.com/wshobson/agents)** (44.1k+ ⭐) — 멀티 에이전트 공용 마켓플레이스
- **[vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)** (36.3k+ ⭐) — Vercel/Next.js 최적화 스킬
