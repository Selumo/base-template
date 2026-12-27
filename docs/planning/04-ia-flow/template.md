# [기능명] IA · 사용자 플로우 · 화면설계 매핑

---

## 1. IA (정보구조도 / 사이트맵)
```text
/ (Landing — Navbar, Hero, Features, Pricing, FAQ, Footer)
├── /login (Google 소셜 로그인)
├── /dashboard (로그인 필수)
│   ├── /dashboard/projects
│   └── /dashboard/settings
└── /terms, /privacy (법적 문서)
```

## 2. 사용자 플로우차트 (Mermaid)
```mermaid
flowchart LR
    A["랜딩 진입"] --> B{"로그인 여부"}
    B -- "아니오" --> C["Google 소셜 로그인"]
    C --> D["대시보드 진입"]
    B -- "예" --> D
    D --> E["핵심 기능 실행"]
    E --> F["결과 확인 / 저장"]
```

## 3. 화면설계 → Storybook 컴포넌트 매핑표
| 화면명 | 라우트 | 사용할 레이아웃 (`widgets/layouts`) | 사용할 블록/UI (`widgets/blocks`, `shared/ui`) | 상태 (Empty/Loading/Error) |
| :--- | :--- | :--- | :--- | :--- |
| 메인 | `/` | `PageShell` | `NavbarBlock`, `HeroBlock`, `BentoFeaturesBlock`, `PricingBlock`, `FaqBlock` | Loading Skeleton |
| 대시보드 | `/dashboard` | `DashboardShell` / `ListDetailLayout` | `StatCard`, `DataTable`, `SearchInput` | `EmptyState` |
| 작업실 | `/studio` | `WorkspaceLayout` | `ResizablePanel`, `MagicCard`, `FileUpload` | Error Boundary |
