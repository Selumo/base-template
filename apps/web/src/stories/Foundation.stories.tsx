import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { THEME_PRESETS, FONT_PRESETS } from "@repo/shared";
import { Button } from "@/shared/ui/primitives/button";
import { Badge } from "@/shared/ui/primitives/badge";

const SEMANTIC_TOKENS = [
  { name: "background", cls: "bg-background text-foreground border border-border" },
  { name: "foreground", cls: "bg-foreground text-background" },
  { name: "primary", cls: "bg-primary text-primary-foreground" },
  { name: "secondary", cls: "bg-secondary text-secondary-foreground" },
  { name: "muted", cls: "bg-muted text-muted-foreground" },
  { name: "accent", cls: "bg-accent text-accent-foreground" },
  { name: "destructive", cls: "bg-destructive text-destructive-foreground" },
  { name: "card", cls: "bg-card text-card-foreground border border-border" },
];

function ColorSystemShowcase() {
  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight">
            tweakcn Open-Source Color Presets ({THEME_PRESETS.length}종)
          </h1>
          <Badge variant="secondary">jnsahaj/tweakcn · MIT</Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          임의 색상 없이 <strong>tweakcn</strong> 공식 오픈소스 프리셋 42종 원본 토큰을 그대로
          적용했습니다. 상단 툴바의 <strong>Color Preset</strong>과{" "}
          <strong>Mode (Light/Dark)</strong>에서 즉시 전환할 수 있습니다.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">현재 활성 시맨틱 토큰</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SEMANTIC_TOKENS.map((t) => (
            <div key={t.name} className="overflow-hidden rounded-xl border border-border">
              <div className={`flex h-20 items-end p-3 text-xs font-semibold ${t.cls}`}>
                --{t.name}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">
          tweakcn 공식 컬러 프리셋 전체 ({THEME_PRESETS.length}종)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {THEME_PRESETS.map((preset) => (
            <div
              key={preset.id}
              data-theme={preset.id}
              className="rounded-xl border border-border bg-background p-5 text-foreground shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">{preset.label}</span>
                <Badge variant="secondary">{preset.id}</Badge>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border border-border"
                  style={{ backgroundColor: preset.preview.primary }}
                  title="light primary"
                />
                <span
                  className="h-5 w-5 rounded-full border border-border"
                  style={{ backgroundColor: preset.preview.secondary }}
                  title="light secondary"
                />
                <span
                  className="h-5 w-5 rounded-full border border-border"
                  style={{ backgroundColor: preset.preview.accent }}
                  title="light accent"
                />
                <span
                  className="h-5 w-5 rounded-full border border-border"
                  style={{ backgroundColor: preset.preview.darkBackground }}
                  title="dark background"
                />
                <span
                  className="h-5 w-5 rounded-full border border-border"
                  style={{ backgroundColor: preset.preview.darkPrimary }}
                  title="dark primary"
                />
              </div>
              <div className="mt-4 flex items-center gap-2">
                <Button size="sm">Primary</Button>
                <Button size="sm" variant="secondary">
                  Secondary
                </Button>
                <Button size="sm" variant="outline">
                  Outline
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function FontSystemShowcase() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Typography &amp; 8 Font Presets</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          8종 웹폰트를 같은 문장으로 비교하고, 상단 툴바의 <strong>Font</strong>에서 전체 블록에
          바로 입혀볼 수 있습니다.
        </p>
      </div>

      <div className="grid gap-4">
        {FONT_PRESETS.map((font) => (
          <div
            key={font.id}
            data-font={font.id}
            style={{ fontFamily: font.fontFamily }}
            className="rounded-xl border border-border bg-card p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="text-base font-bold">{font.label}</span>
                <Badge variant="secondary">{font.category}</Badge>
              </div>
              <code className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                data-font=&quot;{font.id}&quot;
              </code>
            </div>
            <p className="mt-4 text-2xl font-bold tracking-tight">
              아이디어를 하루 만에 프로덕션으로 — Ship Fast 0123456789
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {font.description} · 다람쥐 헌 쳇바퀴에 타고파. The quick brown fox jumps over the
              lazy dog.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const meta: Meta = {
  title: "Foundation/Colors & Fonts",
};

export default meta;

export const Colors: StoryObj = {
  render: () => <ColorSystemShowcase />,
};

export const Fonts: StoryObj = {
  render: () => <FontSystemShowcase />,
};
