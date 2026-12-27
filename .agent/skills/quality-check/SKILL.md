---
name: quality-check
description: "oxfmt, oxlint, steiger(FSD), tsgo 타입체크, pnpm audit 패키지 보안검사를 일괄 실행하고 결과를 보고합니다. 사용자가 '품질 검사', '린트 돌려줘', '타입체크 해줘', '커밋 전 검사', '보안 검사' 등을 요청할 때 사용합니다."
---

# quality-check (Base Template)

## 실행 명령어
```bash
pnpm check        # oxfmt --check + oxlint + steiger(FSD) + tsgo 전체 타입체크
pnpm audit        # 패키지 보안 취약점 검사 (--audit-level=high)
```

자동 포맷팅이 필요하면 먼저 `pnpm format`을 실행합니다.

## 보고 형식
각 항목별로 **PASS / FAIL**과 핵심 오류 줄만 요약해 보고합니다:
1. `oxfmt` (포맷팅)
2. `oxlint` (정적 린트)
3. `steiger` (FSD 레이어 규칙)
4. `tsgo` (전 패키지 타입체크)
5. `pnpm audit` (High/Critical 보안 취약점)

호출자가 수정을 요청하기 전에는 임의로 코드를 고치지 않고 결과와 원인만 정확히 보고합니다.
