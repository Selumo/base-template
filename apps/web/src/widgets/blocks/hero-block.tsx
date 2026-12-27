import * as React from "react";
import { ArrowRight, CheckCircle2, Play } from "lucide-react";
import { Badge } from "@/shared/ui/primitives/badge";
import { Button } from "@/shared/ui/primitives/button";
import { ShimmerButton } from "@/shared/ui/motion/shimmer-button";
import { BorderBeamCard } from "@/shared/ui/motion/border-beam-card";

export interface HeroBlockProps {
  badge?: string;
  headline?: string;
  subheadline?: string;
  primaryCta?: string;
  secondaryCta?: string;
  variant?: "centered" | "split";
}

/** 랜딩 페이지 정석 히어로 & CTA 버튼 배치 블록 */
export function HeroBlock({
  badge = "v1.0 Base Template Ready",
  headline = "아이디어를 하루 만에 프로덕션으로",
  subheadline = "Next.js, Hono, Turso, FSD, Storybook이 미리 조립된 모노레포 베이스 템플릿. 컬러 프리셋과 블록 배치만 골라 바로 시작하세요.",
  primaryCta = "무료로 시작하기",
  secondaryCta = "데모 둘러보기",
  variant = "centered",
}: HeroBlockProps) {
  if (variant === "split") {
    return (
      <section className="rounded-2xl border border-border bg-background px-8 py-14 lg:px-14">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <Badge variant="secondary">{badge}</Badge>
            <h1 className="text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
              {headline}
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">{subheadline}</p>
            <div className="flex flex-wrap items-center gap-3">
              <ShimmerButton>
                {primaryCta}
                <ArrowRight className="h-4 w-4" />
              </ShimmerButton>
              <Button variant="outline" size="lg">
                <Play className="h-4 w-4" />
                {secondaryCta}
              </Button>
            </div>
            <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Google 로그인 기본 탑재
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Vercel &amp; Coolify 호환
              </span>
            </div>
          </div>

          <BorderBeamCard>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Live Preview Workspace</span>
                <Badge>Active</Badge>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-muted p-4">
                  <p className="text-xs text-muted-foreground">API Latency</p>
                  <p className="mt-1 text-xl font-bold">14ms</p>
                </div>
                <div className="rounded-lg bg-muted p-4">
                  <p className="text-xs text-muted-foreground">DB Engine</p>
                  <p className="mt-1 text-xl font-bold">Turso</p>
                </div>
              </div>
              <div className="h-28 rounded-lg border border-dashed border-border bg-muted/40 p-4 text-xs text-muted-foreground">
                서비스 핵심 스크린샷 또는 인터랙티브 데모 영역
              </div>
            </div>
          </BorderBeamCard>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col items-center rounded-2xl border border-border bg-background px-6 py-20 text-center">
      <Badge variant="secondary" className="mb-5">
        {badge}
      </Badge>
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        {headline}
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        {subheadline}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <ShimmerButton>
          {primaryCta}
          <ArrowRight className="h-4 w-4" />
        </ShimmerButton>
        <Button variant="outline" size="lg">
          {secondaryCta}
        </Button>
      </div>
    </section>
  );
}
