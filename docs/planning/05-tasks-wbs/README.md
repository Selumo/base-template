# 05. 태스크 분해 · WBS · 완료 게이트 (`05-tasks-wbs/`)

## 이 폴더의 역할
PRD와 화면설계를 **AI 에이전트와 개발자가 순서대로 실행할 수 있는 하위작업(Phase 1~4)**으로 쪼개고, 완료를 판정하는 **결정론적 검증 게이트(`pnpm check`, `pnpm audit`, `pnpm build`)**와 리스크/백업을 관리합니다.

- **AI 플래닝 대응:** Plan (Task Decomposition) → Execute → Verify (PEV 루프의 핵심)
- **언제 작성하나:** 구현 직전 (`writing-plans` 스킬과 함께 사용)
- **작성 방법:** [template.md](./template.md)를 복사해 `<slug>.md`로 저장합니다.
