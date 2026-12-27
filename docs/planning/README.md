# 기획 문서화 가이드 (`docs/planning/`)

AI 플래닝 에이전트의 **PEV(Planner → Executor → Verifier / Re-plan)** 루프와 시니어 PM의 **실무 기획 플로우**를 1:1로 결합한 기획 문서 폴더 구조입니다. 각 폴더 안에 **설명서(`README.md`)**와 **복사해서 쓰는 템플릿(`template.md`)**이 함께 들어있습니다.

---

## 단계별 폴더 구조 & PEV × PM 매핑

| 폴더 | 시니어 PM 실무 단계 | AI 플래닝 (PEV) | 설명서 & 템플릿 |
| :--- | :--- | :--- | :--- |
| `01-strategy/` | 리서치 · 전략(원페이저) · KPI | 목표 수신 · 맥락 수집 | [README](./01-strategy/README.md) · [template](./01-strategy/template.md) |
| `02-prd/` | 요구사항 정의 · 유저스토리 · AC | 목표 명세화 (Spec) | [README](./02-prd/README.md) · [template](./02-prd/template.md) |
| `03-policy/` | 비즈니스 정책 · 권한 · 예외처리 | 가드레일 · 제약조건 | [README](./03-policy/README.md) · [template](./03-policy/template.md) |
| `04-ia-flow/` | IA · 플로우차트 · 화면설계 | 구조화 · Storybook 매핑 | [README](./04-ia-flow/README.md) · [template](./04-ia-flow/template.md) |
| `05-tasks-wbs/` | WBS · 태스크 분해 · 리스크 | Plan → Execute → Verify | [README](./05-tasks-wbs/README.md) · [template](./05-tasks-wbs/template.md) |
| `06-release-retro/` | QA · 출시 · 회고 | Reflection · Re-plan | [README](./06-release-retro/README.md) · [template](./06-release-retro/template.md) |

---

## 규모별 사용 팁
- **빠른 MVP / 소규모 기능:** `02-prd/` + `05-tasks-wbs/` 2개만 작성해도 충분합니다.
- **신규 서비스 런칭:** `01-strategy/`부터 `06-release-retro/`까지 같은 `<slug>.md` 파일명으로 맞춰 작성하면 파편화 없이 끝까지 추적됩니다.
