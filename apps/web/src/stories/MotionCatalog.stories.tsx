import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "@/shared/ui/primitives/badge";
import { Button } from "@/shared/ui/primitives/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/primitives/card";
import {
  AnimatedHeight,
  CountUp,
  FadeIn,
  GlowPulse,
  HoverLift,
  Presence,
  SlidingTabs,
  Stagger,
  StaggerItem,
} from "@/shared/motion/transitions";
import {
  AmbientMeshOrb,
  AudioWaveMotion,
  DataFlowMotion,
  OrbitLoaderMotion,
  PulseRadarMotion,
  SuccessCheckMotion,
} from "@/shared/motion/graphics";

function MotionTransitionsCatalog() {
  const [tab, setTab] = React.useState("overview");
  const [open, setOpen] = React.useState(true);
  const [showPresence, setShowPresence] = React.useState(true);

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">Motion Transitions (selumo 포팅)</h1>
          <Badge variant="secondary">motion/react</Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          <code>selumo/core</code>의 검증된 모션 프리셋과 OS Reduced Motion 대응 트랜지션
          컴포넌트입니다.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">SlidingTabs · CountUp · GlowPulse</h2>
        <div className="flex flex-wrap items-center gap-6">
          <SlidingTabs
            value={tab}
            onValueChange={setTab}
            items={[
              { value: "overview", label: "개요" },
              { value: "metrics", label: "지표" },
              { value: "automation", label: "자동화" },
            ]}
          />
          <div className="rounded-xl border border-border bg-card px-5 py-3">
            <span className="text-xs text-muted-foreground">CountUp: </span>
            <CountUp to={128400} className="text-xl font-bold" />
          </div>
          <GlowPulse className="rounded-lg">
            <Button>Recommended Plan</Button>
          </GlowPulse>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">Stagger &amp; HoverLift Cards</h2>
        <Stagger className="grid gap-4 sm:grid-cols-3">
          {["fadeUp", "scaleIn", "blurIn"].map((preset) => (
            <StaggerItem key={preset} preset={preset as "fadeUp" | "scaleIn" | "blurIn"}>
              <HoverLift>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Preset: {preset}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground">
                    마우스를 올리면 부드럽게 떠오르고 클릭 시 눌립니다.
                  </CardContent>
                </Card>
              </HoverLift>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">AnimatedHeight</span>
            <Button size="sm" variant="outline" onClick={() => setOpen((v) => !v)}>
              {open ? "접기" : "펼치기"}
            </Button>
          </div>
          <AnimatedHeight
            open={open}
            className="rounded-lg bg-muted p-4 text-xs text-muted-foreground"
          >
            높이가 0에서 auto로 자연스럽게 열리고 닫힙니다.
          </AnimatedHeight>
        </div>

        <div className="space-y-3 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Presence</span>
            <Button size="sm" variant="outline" onClick={() => setShowPresence((v) => !v)}>
              {showPresence ? "숨기기" : "보이기"}
            </Button>
          </div>
          <Presence show={showPresence} preset="scaleIn">
            <FadeIn preset="fade">
              <div className="rounded-lg bg-secondary p-4 text-xs font-medium text-secondary-foreground">
                마운트/언마운트 시 scaleIn + exit 애니메이션이 적용됩니다.
              </div>
            </FadeIn>
          </Presence>
        </div>
      </section>
    </div>
  );
}

function MotionGraphicsCatalog() {
  const [replayKey, setReplayKey] = React.useState(0);

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Motion Graphics Assets</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            현재 활성 컬러 프리셋(<code>--primary</code>)에 자동 반응하는 경량 벡터 모션 그래픽 에셋
            카탈로그입니다.
          </p>
        </div>
        <Button size="sm" variant="outline" onClick={() => setReplayKey((k) => k + 1)}>
          드로잉 애니메이션 다시 재생
        </Button>
      </div>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="flex flex-col items-center justify-center gap-3 p-6">
          <SuccessCheckMotion key={replayKey} />
          <span className="text-xs font-semibold">Success Check</span>
        </Card>
        <Card className="flex flex-col items-center justify-center gap-3 p-6">
          <AudioWaveMotion />
          <span className="text-xs font-semibold">AI Audio Wave</span>
        </Card>
        <Card className="flex flex-col items-center justify-center gap-3 p-6">
          <OrbitLoaderMotion />
          <span className="text-xs font-semibold">Orbit Loader</span>
        </Card>
        <Card className="flex flex-col items-center justify-center gap-3 p-6">
          <PulseRadarMotion />
          <span className="text-xs font-semibold">Live Pulse Radar</span>
        </Card>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">Data Pipeline / Automation Flow</h2>
        <DataFlowMotion />
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">Ambient Mesh Orb Background</h2>
        <AmbientMeshOrb>
          <div className="text-center">
            <Badge variant="secondary">Ambient Motion</Badge>
            <h3 className="mt-2 text-xl font-bold">AI &amp; Hero Section Background</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              테마 컬러에 맞춰 부드럽게 유영하는 그라데이션 오브 배경입니다.
            </p>
          </div>
        </AmbientMeshOrb>
      </section>
    </div>
  );
}

const meta: Meta = {
  title: "Motion/Transitions & Graphics",
};

export default meta;

export const Transitions: StoryObj = { render: () => <MotionTransitionsCatalog /> };
export const GraphicsAssets: StoryObj = { render: () => <MotionGraphicsCatalog /> };
