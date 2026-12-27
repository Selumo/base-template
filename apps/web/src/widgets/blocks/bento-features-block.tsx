import * as React from "react";
import { Bot, Database, Layers, ShieldCheck, Smartphone, Zap } from "lucide-react";
import { Badge } from "@/shared/ui/primitives/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/primitives/card";

const FEATURES = [
  {
    icon: Zap,
    title: "Hono 이식 → 독립 분리",
    description:
      "초기엔 Next.js 내부 Route Handler로, 확장 시 코드 수정 없이 독립 서버로 분리합니다.",
    span: "md:col-span-2",
  },
  {
    icon: Database,
    title: "libSQL → Turso",
    description: "로컬 파일 DB로 빠르게 개발하고 환경변수 하나로 Turso에 프로덕션 배포합니다.",
    span: "",
  },
  {
    icon: Smartphone,
    title: "Expo 네이티브 확장",
    description: "Hono RPC 클라이언트와 Zod 스키마, 토큰을 apps/mobile과 그대로 공유합니다.",
    span: "",
  },
  {
    icon: Bot,
    title: "n8n / MCP 자동화 & GEO",
    description: "/api/internal/* API Key 미들웨어와 llms.txt · JSON-LD가 기본 내장되어 있습니다.",
    span: "md:col-span-2",
  },
  {
    icon: ShieldCheck,
    title: "관측성 & CS 풀스택",
    description: "GlitchTip, Umami, Metabase, Chatwoot가 환경변수만 넣으면 바로 연동됩니다.",
    span: "md:col-span-2",
  },
  {
    icon: Layers,
    title: "FSD + Storybook 우선",
    description: "레퍼런스 컬러와 블록 배치를 Storybook에서 먼저 검수하고 화면을 조립합니다.",
    span: "",
  },
];

/** 랜딩 페이지 Bento Grid 기능 소개 배치 블록 */
export function BentoFeaturesBlock() {
  return (
    <section id="features" className="space-y-8 rounded-2xl border border-border bg-background p-8">
      <div className="max-w-2xl">
        <Badge variant="secondary">Features</Badge>
        <h2 className="mt-3 text-3xl font-bold tracking-tight">반복 개발을 없애는 풀스택 베이스</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          자주 쓰는 인프라와 UI 패턴을 미리 조립해 두어, 새 서비스마다 핵심 기능에만 집중할 수
          있습니다.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {FEATURES.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} className={item.span}>
              <CardHeader className="pb-2">
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                  <Icon className="h-4 w-4" />
                </div>
                <CardTitle className="text-base">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
