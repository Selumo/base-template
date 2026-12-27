# [기능명] PRD (요구사항정의서)

- **상태:** `Draft` | `Approved` | `Implemented`
- **상위 문서:** [원페이저](./01-one-pager.md)

---

## 1. 현재 상태 (Current State)
- 이미 구현된 것:
- 부족하거나 없는 것:

## 2. 유저스토리 & 인수조건 (Acceptance Criteria)
| ID | 유저스토리 ("~로서 ~을 원한다") | 완료/인수 조건 (검증 가능한 문장) | 우선순위 |
| :--- | :--- | :--- | :---: |
| US-1 | 사용자로서 Google 계정으로 3초 만에 로그인하고 싶다 | `/api/auth/*` 통과 후 세션 쿠키 발급 및 대시보드 이동 | P0 |
| US-2 | | | P1 |

## 3. 시스템 변경 범위 (Base Template 매핑)
- **DB (`packages/db`):** 추가/변경 테이블
- **공용 스키마 (`packages/shared`):** Zod 스키마
- **API (`packages/api`):** 신규 Hono 라우트 (`/api/v1/...`, `/api/internal/...`)
- **Web (`apps/web` FSD):** `views/`, `widgets/`, `features/`, `entities/`
- **Mobile (`apps/mobile`):** Expo 대응 여부
- **자동화 (n8n / MCP):** 필요한 Webhook / 예약작업

## 4. 비기능 요구사항
- **SEO / GEO / AEO:** 메타데이터, `llms.txt`, JSON-LD 업데이트 여부
- **분석 / CS:** Umami 이벤트명, GlitchTip 에러 컨텍스트, Chatwoot 연동 여부

## 5. 결정 필요 (Open Decisions)
- [ ] (비용·데이터·제품 방향이 갈리는 항목만 기록)
