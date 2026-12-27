---
name: ui-design
description: "베이스 템플릿의 Storybook(tweakcn 42종 컬러, 8종 폰트, 195+ 오픈소스 컴포넌트, 10종 레이아웃)에서 레퍼런스 기반으로 화면을 조립할 때 사용합니다. 사용자가 '화면 디자인해줘', 'UI 만들어줘', '테마 색 정해줘', '랜딩 페이지 만들어줘' 등을 요청할 때 실행합니다."
---

# ui-design (Base Template)

기존에 설치된 컴포넌트·레이아웃·토큰을 조합해 화면을 조립합니다. 매번 처음부터 새로 그리지 않습니다.

## 사용 가능한 소스 (Storybook `http://localhost:6006`)
| 결정 영역 | 파일 경로 | Storybook 메뉴 |
| :--- | :--- | :--- |
| 컬러 프리셋 (42종) | `apps/web/src/shared/styles/themes.css` (`jnsahaj/tweakcn`) | `Foundation / Colors & Fonts -> Colors` |
| 폰트 프리셋 (8종) | `apps/web/src/shared/styles/fonts.css` | `Foundation / Colors & Fonts -> Fonts` |
| 심플 아이콘 (3종) | `lucide-react`, `@phosphor-icons/react`, `@tabler/icons-react` | `Foundation / Icons` |
| 페이지 레이아웃 (10종) | `apps/web/src/widgets/layouts/page-layouts.tsx` | `Layouts / Page Layouts (10 Patterns)` |
| 페이지 블록 & 모바일 | `apps/web/src/widgets/blocks/` | `Blocks / Page Layouts`, `Blocks / Mobile Native (Expo)` |
| 오픈소스 UI (195+종) | `apps/web/src/shared/ui/primitives/` (shadcn · Magic UI · Dice UI) | `UI / shadcn Official`, `Magic UI`, `Dice UI` |
| 모션 & 그래픽 | `apps/web/src/shared/motion/` | `Motion / Transitions & Graphics` |

## 작업 절차
1. **토큰 확정:** 레퍼런스에 가장 가까운 `tweakcn` 컬러 프리셋과 폰트를 골라 `apps/web/src/app/layout.tsx`의 `data-theme`, `data-font`에 반영합니다.
2. **레이아웃 선택:** `widgets/layouts/`에서 화면 성격에 맞는 뼈대(`WorkspaceLayout`, `ListDetailLayout`, `SplitViewLayout`, `ArticleLayout`, `FormLayout` 등)를 선택합니다.
3. **블록 & 컴포넌트 조립:** 하드코딩 색상(`#...`) 대신 시맨틱 토큰(`bg-background`, `text-foreground`, `bg-primary` 등)만 사용합니다.
4. **FSD 배치 & 검증:** 화면은 `src/views/`, 재사용 조합은 `src/widgets/` 또는 `src/features/`에 두고 `pnpm lint:fsd`로 레이어 규칙을 검증합니다.
