import { defineConfig } from "steiger";
import fsd from "@feature-sliced/steiger-plugin";

export default defineConfig([
  ...fsd.configs.recommended,
  {
    // Next.js App Router(src/app), Storybook 카탈로그(src/stories) 제외
    ignores: ["**/src/app/**", "**/src/stories/**"],
  },
  {
    // 핵심 FSD 레이어 역참조 / 크로스 슬라이스 차단은 엄격(error) 유지,
    // 템플릿 카탈로그·shadcn CLI(hooks) 특성상 과도한 구조 규칙만 완화
    rules: {
      "fsd/forbidden-imports": "error",
      "fsd/no-cross-imports": "error",
      "fsd/insignificant-slice": "off",
      "fsd/public-api": "off",
      "fsd/no-public-api-sidestep": "off",
      "fsd/no-segmentless-slices": "off",
      "fsd/segments-by-purpose": "off",
    },
  },
]);
