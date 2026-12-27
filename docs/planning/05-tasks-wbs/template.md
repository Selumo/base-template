# [기능명] 태스크 분해 (WBS) & PEV 검증 게이트

AI 플래닝 에이전트의 **Task Decomposition → Execute → Verify → Re-plan** 실행 보드입니다.

---

## 1. 작업 분해 (순서대로 실행)

### Phase 1: 디자인 & Storybook 검증
- [ ] 컬러 프리셋(`tweakcn`) · 폰트 확정 및 `layout.tsx` 반영
- [ ] 신규 UI/블록 Storybook 작성 및 `http://localhost:6006` 확인

### Phase 2: DB & Hono API
- [ ] `packages/db` 스키마 추가 및 `pnpm db:push`
- [ ] `packages/shared` Zod 스키마 추가
- [ ] `packages/api` Hono 라우트 구현 (`AppType` 자동 반영)

### Phase 3: 프론트엔드 FSD 연동
- [ ] `entities/` · `features/` · `widgets/` · `views/` 구현
- [ ] 로딩 / 빈 상태 / 에러 바운더리 처리

### Phase 4: 자동화 & 관측성 (해당 시)
- [ ] `/api/internal/*` 엔드포인트 & n8n/MCP 연결
- [ ] Umami 이벤트 트래킹 & SEO/GEO(`site.ts`, `llms.txt`) 반영

---

## 2. 결정론적 완료 게이트 (Verifier — 모두 통과해야 완료)
- [ ] `pnpm format && pnpm check` (`oxfmt` · `oxlint` · `steiger` · `tsgo` **0 errors**)
- [ ] `pnpm audit` (High/Critical **0건**)
- [ ] `pnpm build` (Next.js 프로덕션 빌드 성공)
- [ ] 브라우저/Storybook 핵심 시나리오 직접 동작 확인

---

## 3. 리스크 & 백업 방안
| 리스크 | 발생 가능성 | 대응 / 백업 방안 |
| :--- | :---: | :--- |
| 외부 API 지연/장애 | 중 | 타임아웃 설정 + GlitchTip 리포팅 + 폴백 UI |
