import React from "react";
import type { Preview } from "@storybook/react";
import { THEME_PRESETS, FONT_PRESETS } from "@repo/shared";
import { TooltipProvider } from "@/shared/ui/primitives/tooltip";
import "../src/app/globals.css";

const preview: Preview = {
  globalTypes: {
    theme: {
      name: "Color Preset",
      description: "tweakcn 공식 오픈소스 컬러 프리셋 (42종)",
      defaultValue: "modern-minimal",
      toolbar: {
        icon: "paintbrush",
        dynamicTitle: true,
        items: THEME_PRESETS.map((t) => ({ value: t.id, title: t.label })),
      },
    },
    font: {
      name: "Font",
      description: "폰트 프리셋 선택 (8종)",
      defaultValue: "pretendard",
      toolbar: {
        icon: "document",
        dynamicTitle: true,
        items: FONT_PRESETS.map((f) => ({ value: f.id, title: f.label })),
      },
    },
    mode: {
      name: "Mode",
      description: "라이트 / 다크 모드 전환",
      defaultValue: "light",
      toolbar: {
        icon: "mirror",
        dynamicTitle: true,
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme as string) || "modern-minimal";
      const font = (context.globals.font as string) || "pretendard";
      const mode = (context.globals.mode as string) || "light";

      React.useEffect(() => {
        const root = document.documentElement;
        root.setAttribute("data-theme", theme);
        root.setAttribute("data-font", font);
        root.classList.toggle("dark", mode === "dark");
      }, [theme, font, mode]);

      return (
        <div
          data-theme={theme}
          data-font={font}
          style={{ fontFamily: "var(--font-active)" }}
          className={`${mode === "dark" ? "dark " : ""}min-h-[200px] bg-background p-6 text-foreground`}
        >
          <TooltipProvider>
            <Story />
          </TooltipProvider>
        </div>
      );
    },
  ],
  parameters: {
    layout: "fullscreen",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
