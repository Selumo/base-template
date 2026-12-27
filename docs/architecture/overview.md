# 아키텍처 개요 (`docs/architecture/`)

## 1. 핵심 설계 철학
1. **초기엔 단일 배포, 성장 시 무수정 분리:** 초기에는 Next.js Route Handler에 Hono를 이식해 Vercel 단일 배포로 속도를 극대화하고, 트래픽이나 요구가 커지면 `packages/api`를 그대로 `apps/api`로 떼어내 독립 배포합니다.
2. **웹과 앱(Expo)의 완전한 타입·로직 공유:** API 클라이언트(`@repo/api-client`), Zod 스키마 및 디자인 토큰 메타데이터(`@repo/shared`)는 DOM/Next/Node 의존성이 0%인 순수 TypeScript로 유지합니다.
3. **강제되는 프론트엔드 경계 (FSD + `steiger`):** 여러 서비스를 빠르게 찍어내도 코드가 꼬이지 않도록 Feature-Sliced Design 레이어 규칙을 CI(`pnpm lint:fsd`)에서 자동 검사합니다.

---

## 2. 모노레포 디렉토리 구조 (`pnpm workspace`)

```text
base-template/
├── apps/
│   ├── web/                  # Next.js 15 (App Router) + Tailwind v4 + FSD + Storybook
│   └── mobile/               # Expo 네이티브 앱 확장 슬롯 (NativeWind + @rnr 레지스트리)
├── packages/
│   ├── api/                  # Hono 본체 (Next.js 의존성 0%, Better Auth Google, /internal, /health)
│   ├── api-client/           # Hono RPC (hc<AppType>) 클라이언트 팩토리 (web / mobile 공용)
│   ├── db/                   # Drizzle ORM + @libsql/client (로컬 libSQL ↔ Turso)
│   └── shared/               # 순수 TS: Zod 스키마, tweakcn 42종 컬러 & 8종 폰트 메타데이터
├── docker/
│   └── Dockerfile.web        # Coolify 테스트 배포용 멀티스테이지 Dockerfile
├── docs/                     # 템플릿 종합 문서
├── .agent/                   # 공용 에이전트 룰 & 스킬 원본 (SSOT)
└── .claude/                  # .agent/로의 심볼릭 링크 (Claude Code 호환)
```

---

## 3. 프론트엔드 FSD 레이어 규칙 (`apps/web/src/`)

| 레이어 | 경로 | 역할 |
| :--- | :--- | :--- |
| **Next.js App Router** | `src/app/` | 라우팅, `layout.tsx`, `robots.ts`, `sitemap.ts`, `api/[[...route]]/route.ts` 어댑터 전용 |
| **Views (FSD Pages)** | `src/views/` | Next.js `pages`와 충돌을 피한 페이지 조립 레이어 |
| **Widgets** | `src/widgets/` | 독립적인 UI 블록(`blocks/`), 페이지 레이아웃(`layouts/`) |
| **Features** | `src/features/` | 유저 액션 단위 기능 (예: Google 로그인 버튼, 검색 필터) |
| **Entities** | `src/entities/` | 도메인 모델 및 도메인 UI (예: User 카드) |
| **Shared** | `src/shared/` | `ui/`(컴포넌트), `motion/`, `styles/`, `config/`, `seo/`, `integrations/`, `api/`, `hooks/`, `lib/` |

- **단방향 의존성:** `shared → entities → features → widgets → views`
- **자동 검증:** `apps/web/steiger.config.ts`에서 `fsd/forbidden-imports`와 `fsd/no-cross-imports`를 `error`로 강제합니다.

---

## 4. 추후 Hono 독립 서버 분리 & Expo 확장 절차

### Hono 분리 배포
1. `apps/api` 폴더를 만들고 `@repo/api`의 `app`을 Node(`@hono/node-server`), Bun, Cloudflare Workers, 또는 Docker로 감싸 배포합니다.
2. `apps/web`의 `.env`에서 `NEXT_PUBLIC_API_URL`을 분리된 API 도메인으로 변경합니다.
3. 비즈니스 로직 수정은 **0줄**입니다.

### Expo 네이티브 앱 추가 (`apps/mobile`)
1. `apps/mobile`에서 `pnpm dlx @react-native-reusables/cli@latest init` 실행
2. `@repo/api-client`의 `createApiClient({ baseUrl, getHeaders })`에 `SecureStore` Bearer 토큰을 주입해 웹과 동일한 Hono API를 타입 안전하게 호출합니다.
