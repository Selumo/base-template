# UI / UX & 디자인 시스템 가이드 (`docs/ui-ux/`)

새 서비스를 시작할 때 **웹 디자인 레퍼런스를 먼저 찾고, Storybook에서 컬러·폰트·레이아웃을 확정한 뒤 개발하는 워크플로우**에 최적화되어 있습니다.

---

## 1. Storybook 우선 개발 (`pnpm storybook` → `http://localhost:6006`)

Storybook 상단 툴바에서 아래 3가지를 실시간 조합하며 모든 컴포넌트와 페이지 레이아웃을 즉시 검수할 수 있습니다.
- **Color Preset (42종):** `jnsahaj/tweakcn` (MIT) 공식 오픈소스 원본 프리셋 전체 (`Modern Minimal`, `Claude`, `Supabase`, `Vercel`, `Catppuccin`, `Neo Brutalism`, `Notebook`, `Cyberpunk` 등)
- **Font (8종):** `Pretendard`, `Wanted Sans`, `SUIT`, `Noto Sans KR`, `IBM Plex Sans KR`, `Nanum Myeongjo`, `Gmarket Sans`, `JetBrains Mono`
- **Mode:** `Light` / `Dark`

> **실제 앱에 적용하기:** 결정한 프리셋 ID를 `apps/web/src/app/layout.tsx`의 `<html data-theme="..." data-font="...">`에 넣으면 즉시 전체 서비스에 반영됩니다.

---

## 2. 미리 설치된 오픈소스 UI 컴포넌트 카탈로그 (195+종)

| 라이브러리 | 수량 | 설치 경로 | Storybook 메뉴 | 주요 용도 |
| :--- | :--- | :--- | :--- | :--- |
| **shadcn/ui 공식 전체** | 62종 | `shared/ui/primitives/` | `UI / shadcn Official (All)` | Button, Dialog, Sheet, Select, Calendar, Command, Sidebar, Table, Chart, Form 등 코어 전체 |
| **Magic UI 공식 전체** | 80종 | `shared/ui/primitives/` | `UI / Magic UI (All 80 Official)` | Shimmer/Rainbow 버튼, BorderBeam, MagicCard, Marquee, AuroraText, Iphone/Android/Safari 목업, Terminal, RetroGrid 등 |
| **Dice UI 공식 전체** | 53종 | `shared/ui/primitives/` | `UI / Dice UI (All 53 Official)` | QRCode, TagsInput, FileUpload, Gauge, CircularProgress, Status, Rating, Timeline, Kanban, Sortable, Stepper, Cropper 등 |
| **확장 폼 & 대시보드 유틸** | 6종 | `shared/ui/forms/`, `advanced/` | `UI / Forms`, `UI / Advanced & Motion` | SearchInput(`⌘K`), TagInput, FileDropzone, StatCard, DataTable, EmptyState |

추가 컴포넌트가 필요할 때는 `apps/web/components.json`에 등록된 멀티 레지스트리(`@magicui`, `@diceui`, `@kibo-ui`)를 통해 `pnpm dlx shadcn@latest add @레지스트리/이름`으로 즉시 설치할 수 있습니다.

---

## 3. 페이지 레이아웃 & 배치 블록 카탈로그

### ① 비-shadcn 순수 페이지 레이아웃 10종 (`widgets/layouts/page-layouts.tsx`)
Storybook: `Layouts / Page Layouts (10 Patterns)`
- `WorkspaceLayout`: 상단 툴바 + 좌측 툴 레일 + 중앙 캔버스 + 플로팅 액션 + 우측 리사이저블 인스펙터 (AI Studio / Figma 스타일)
- `ListDetailLayout`: 인박스 / CS / 관리자 마스터-디테일 2단 리사이저블 (모바일 자동 전환)
- `SplitViewLayout`: 좌우 50:50 리사이저블 분할 뷰 (에디터+프리뷰, 지도+리스트)
- `ArticleLayout`: 블로그·문서 읽기 레이아웃 + 우측 Sticky 목차(TOC)
- `FormLayout` / `FormSection` / `FormRow`: 좌측 설명 · 우측 폼 + 하단 Sticky 저장 바
- `PageShell` / `PageHeader` / `ToolbarLayout`: 내부 서비스 표준 헤더 + 필터 툴바
- `SettingsLayout` / `CenteredLayout` / `LegalDocumentLayout` (이용약관 · 개인정보처리방침)

### ② shadcn 공식 Blocks & 랜딩/SaaS 블록 (`widgets/blocks/`)
- `Blocks / shadcn Official Blocks`: `Dashboard 01` (풀 대시보드), `Login 04` (Split 로그인 + `/public/placeholder.svg`)
- `Blocks / Page Layouts`: `Navbar`, `HeroCentered`, `HeroSplit`, `BentoFeatures`, `Pricing`, `FaqAEO`, `AuthCentered`, `AuthSplit`, `DashboardShell`, `SettingsPage`, `Footer`
- `Blocks / Mobile Native (Expo)`: iOS/Android 375px Safe Area 프레임 기반 `Home + Bottom Tab Bar`, `Onboarding & Google Auth`, `Grouped Settings`

---

## 4. 심플 아이콘 (3대 오픈소스) & 모션 그래픽 에셋
- **아이콘 (`Foundation / Icons`):** `lucide-react`, `@phosphor-icons/react` (`light` / `regular` / `duotone`), `@tabler/icons-react` — Storybook에서 검색 및 클릭 시 import 코드 복사 지원
- **모션 트랜지션 (`shared/motion/`):** `FadeIn`, `Reveal`, `Stagger`, `GlowPulse`, `HoverLift`, `Presence`, `AnimatedHeight`, `SlidingTabs`, `CountUp` (OS Reduced Motion 대응)
- **모션 그래픽 에셋 (`Motion / Transitions & Graphics`):** `SuccessCheckMotion`, `AudioWaveMotion`, `OrbitLoaderMotion`, `PulseRadarMotion`, `DataFlowMotion`, `AmbientMeshOrb`
