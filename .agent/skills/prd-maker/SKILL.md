---
name: prd-maker
description: "아이디어, 피드백, 버그 리포트를 docs/planning/<slug>/prd.md 형식의 PRD로 정리합니다. 사용자가 'PRD 써줘', '기획서 정리해줘', '기능 명세 만들어줘' 등을 요청할 때 사용합니다."
---

# prd-maker (Base Template)

아이디어가 바로 코드로 튀어나가지 않도록 `docs/planning/_templates/`의 표준 템플릿(`01-one-pager.md` ~ `06-release-retro.md`)을 바탕으로 `docs/planning/<slug>/` 아래에 문서를 정리합니다. 작성 후 `writing-plans` 스킬로 이어집니다.

## 포함해야 할 섹션
1. **배경 & 현재 상태 (Current State):** 실제 코드베이스에서 이미 있는 것과 없는 것을 근거로 명시
2. **목표 & 범위 (In Scope):** 이번 작업으로 검증할 핵심 1~3가지
3. **제외 범위 (Out of Scope):** 나중에 미루는 항목과 이유
4. **아키텍처 영향:** `packages/db`, `packages/api`, `packages/shared`, `apps/web` (FSD), `apps/mobile` 변경 범위
5. **완료 기준 (Acceptance Criteria):** 테스트, `pnpm check`, Storybook/브라우저 확인으로 객관 검증 가능한 체크리스트
6. **결정 필요 (Open Decisions):** 데이터 손실·비용·제품 방향이 갈리는 결정만 기록 (사소한 구현 세부사항은 직접 결정)
