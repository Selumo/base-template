import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Marquee } from "@/shared/ui/primitives/marquee";
import { NumberTicker } from "@/shared/ui/primitives/number-ticker";
import { AnimatedGradientText } from "@/shared/ui/primitives/animated-gradient-text";
import { AnimatedShinyText } from "@/shared/ui/primitives/animated-shiny-text";
import { AuroraText } from "@/shared/ui/primitives/aurora-text";
import { SparklesText } from "@/shared/ui/primitives/sparkles-text";
import { HyperText } from "@/shared/ui/primitives/hyper-text";
import { WordRotate } from "@/shared/ui/primitives/word-rotate";
import { MorphingText } from "@/shared/ui/primitives/morphing-text";
import { TypingAnimation } from "@/shared/ui/primitives/typing-animation";
import { MagicCard } from "@/shared/ui/primitives/magic-card";
import { NeonGradientCard } from "@/shared/ui/primitives/neon-gradient-card";
import { ShimmerButton } from "@/shared/ui/primitives/shimmer-button";
import { RainbowButton } from "@/shared/ui/primitives/rainbow-button";
import { ShinyButton } from "@/shared/ui/primitives/shiny-button";
import { PulsatingButton } from "@/shared/ui/primitives/pulsating-button";
import { InteractiveHoverButton } from "@/shared/ui/primitives/interactive-hover-button";
import { BorderBeam } from "@/shared/ui/primitives/border-beam";
import { ShineBorder } from "@/shared/ui/primitives/shine-border";
import { Meteors } from "@/shared/ui/primitives/meteors";
import { DotPattern } from "@/shared/ui/primitives/dot-pattern";
import { GridPattern } from "@/shared/ui/primitives/grid-pattern";
import { RetroGrid } from "@/shared/ui/primitives/retro-grid";
import { Iphone } from "@/shared/ui/primitives/iphone";
import { Android } from "@/shared/ui/primitives/android";
import { Safari } from "@/shared/ui/primitives/safari";
import {
  Terminal,
  TypingAnimation as TerminalTyping,
  AnimatedSpan,
} from "@/shared/ui/primitives/terminal";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/primitives/card";
import { Badge } from "@/shared/ui/primitives/badge";

const ITEMS = [
  "Next.js 15",
  "Hono API",
  "Turso DB",
  "Expo Native",
  "tweakcn 42 Themes",
  "n8n / MCP",
  "GlitchTip",
  "Umami",
];

function ButtonsAndCards() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <div>
        <div className="flex items-center gap-2">
          <SparklesText className="text-3xl font-bold">Magic UI (80종 전체 설치됨)</SparklesText>
          <Badge variant="secondary">@magicui</Badge>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          <code>@magicui</code> 공식 레지스트리의 80개 전체 컴포넌트가{" "}
          <code>shared/ui/primitives/</code>에 설치되어 있습니다.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">Interactive &amp; Motion Buttons</h2>
        <div className="flex flex-wrap items-center gap-4">
          <ShimmerButton>
            <span className="text-sm font-medium text-white">Shimmer Button</span>
          </ShimmerButton>
          <RainbowButton>Rainbow Button</RainbowButton>
          <ShinyButton>Shiny Button</ShinyButton>
          <PulsatingButton>Pulsating CTA</PulsatingButton>
          <InteractiveHoverButton>Hover Action</InteractiveHoverButton>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <MagicCard className="rounded-xl p-6">
          <h3 className="text-base font-semibold">Magic Card</h3>
          <p className="mt-1 text-sm text-muted-foreground">마우스 포인터 스포트라이트 효과</p>
        </MagicCard>

        <Card className="relative overflow-hidden">
          <CardHeader>
            <CardTitle>Border Beam</CardTitle>
            <CardDescription>테두리를 따라 흐르는 빛</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Number Ticker: <NumberTicker value={48290} className="font-bold text-foreground" />
          </CardContent>
          <BorderBeam duration={8} size={120} />
        </Card>

        <Card className="relative overflow-hidden">
          <ShineBorder shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]} />
          <CardHeader>
            <CardTitle>Shine Border</CardTitle>
            <CardDescription>멀티 컬러 샤인 보더</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            강조 카드 및 요금제 카드에 적합
          </CardContent>
        </Card>
      </section>

      <NeonGradientCard className="max-w-lg">
        <span className="text-xl font-bold">Neon Gradient Card</span>
        <p className="mt-1 text-sm text-muted-foreground">강렬한 네온 글로우 포인트 카드</p>
      </NeonGradientCard>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground">Marquee</h3>
        <div className="overflow-hidden rounded-xl border border-border bg-card py-4">
          <Marquee pauseOnHover className="[--duration:20s]">
            {ITEMS.map((item) => (
              <div
                key={item}
                className="mx-2 rounded-lg border border-border bg-muted/50 px-4 py-2 text-sm font-medium"
              >
                {item}
              </div>
            ))}
          </Marquee>
        </div>
      </section>
    </div>
  );
}

function TextAnimationsAndBackgrounds() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <section className="space-y-5 rounded-2xl border border-border bg-card p-8">
        <h2 className="text-base font-semibold">Text Animations</h2>
        <div className="flex flex-wrap items-center gap-4">
          <AnimatedGradientText className="rounded-full border border-border px-4 py-1 text-sm font-semibold">
            Animated Gradient Text
          </AnimatedGradientText>
          <AnimatedShinyText className="rounded-full border border-border px-4 py-1 text-sm">
            ✨ Animated Shiny Text
          </AnimatedShinyText>
        </div>
        <h3 className="text-3xl font-bold">
          Ship Faster with <AuroraText>Aurora Text</AuroraText>
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border p-4">
            <p className="mb-1 text-xs text-muted-foreground">HyperText (호버 시 스크램블)</p>
            <HyperText className="text-xl font-bold">BASE TEMPLATE</HyperText>
          </div>
          <div className="rounded-xl border border-border p-4">
            <p className="mb-1 text-xs text-muted-foreground">WordRotate</p>
            <WordRotate
              className="text-xl font-bold"
              words={["Next.js", "Hono API", "Turso DB", "Expo Native"]}
            />
          </div>
          <div className="rounded-xl border border-border p-4">
            <p className="mb-1 text-xs text-muted-foreground">TypingAnimation</p>
            <TypingAnimation className="text-lg font-semibold">
              pnpm install &amp;&amp; pnpm dev
            </TypingAnimation>
          </div>
          <div className="rounded-xl border border-border p-4">
            <p className="mb-1 text-xs text-muted-foreground">MorphingText</p>
            <MorphingText className="h-10 text-2xl" texts={["Design", "Build", "Deploy"]} />
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl border border-border bg-card">
          <Meteors number={16} />
          <span className="z-10 text-base font-semibold">Meteors</span>
        </div>
        <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl border border-border bg-card">
          <DotPattern className="opacity-50" />
          <span className="z-10 text-base font-semibold">Dot Pattern</span>
        </div>
        <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl border border-border bg-card">
          <GridPattern className="opacity-40" />
          <span className="z-10 text-base font-semibold">Grid Pattern</span>
        </div>
      </section>

      <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-xl border border-border bg-card">
        <RetroGrid />
        <span className="z-10 text-2xl font-bold">Retro Grid Background</span>
      </div>

      <Terminal>
        <TerminalTyping>&gt; pnpm dlx shadcn@latest add @magicui/terminal</TerminalTyping>
        <AnimatedSpan className="text-emerald-500">
          ✔ Magic UI 80 components installed.
        </AnimatedSpan>
        <AnimatedSpan className="text-emerald-500">✔ Dice UI 53 components installed.</AnimatedSpan>
        <AnimatedSpan className="text-muted-foreground">Ready to ship.</AnimatedSpan>
      </Terminal>
    </div>
  );
}

function DeviceMockups() {
  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <div>
        <h2 className="text-xl font-bold">Device Mockups (iPhone · Android · Safari)</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          랜딩 페이지나 앱 스토어 소개 섹션에 바로 쓰는 Magic UI 공식 디바이스 목업입니다.
        </p>
      </div>
      <div className="grid items-start gap-8 md:grid-cols-2">
        <div className="mx-auto w-[280px]">
          <Iphone />
        </div>
        <div className="mx-auto w-[280px]">
          <Android />
        </div>
      </div>
      <Safari url="https://myservice.app" />
    </div>
  );
}

const meta: Meta = {
  title: "UI/Magic UI (All 80 Official)",
};

export default meta;

export const ButtonsCardsMarquee: StoryObj = { render: () => <ButtonsAndCards /> };
export const TextAndBackgrounds: StoryObj = { render: () => <TextAnimationsAndBackgrounds /> };
export const DeviceMockupsCatalog: StoryObj = { render: () => <DeviceMockups /> };
