import * as React from "react";
import { Check } from "lucide-react";
import { Badge } from "@/shared/ui/primitives/badge";
import { Button } from "@/shared/ui/primitives/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/primitives/card";
import { cn } from "@/shared/lib/cn";

const PLANS = [
  {
    name: "Starter",
    price: "무료",
    description: "사이드 프로젝트 및 프로토타입 검증용",
    features: ["로컬 libSQL + Vercel 배포", "Google 소셜 로그인", "기본 Storybook 컴포넌트"],
    cta: "무료로 시작",
    popular: false,
  },
  {
    name: "Pro",
    price: "₩29,000",
    period: "/월",
    description: "실제 유저를 받는 프로덕션 SaaS용",
    features: [
      "Turso 프로덕션 DB 연동",
      "n8n / MCP 자동화 API",
      "Coolify Docker 테스트 배포",
      "우선 지원",
    ],
    cta: "Pro 시작하기",
    popular: true,
  },
  {
    name: "Scale",
    price: "문의",
    description: "Hono 독립 서버 분리 및 Expo 앱 확장",
    features: ["Hono 독립 서버 분리 아키텍처", "Expo 네이티브 앱 패키지", "전용 커스텀 블록 설계"],
    cta: "도입 문의",
    popular: false,
  },
];

/** 3단 SaaS 요금제 카드 배치 블록 */
export function PricingBlock() {
  return (
    <section className="space-y-8 rounded-2xl border border-border bg-background p-8">
      <div className="text-center">
        <Badge variant="secondary">Pricing</Badge>
        <h2 className="mt-3 text-3xl font-bold tracking-tight">명확하고 단순한 요금제</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          서비스 규모에 맞춰 단계적으로 확장할 수 있습니다.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {PLANS.map((plan) => (
          <Card
            key={plan.name}
            className={cn("flex flex-col", plan.popular && "border-primary ring-1 ring-primary")}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{plan.name}</CardTitle>
                {plan.popular && <Badge>인기</Badge>}
              </div>
              <CardDescription>{plan.description}</CardDescription>
              <div className="pt-3">
                <span className="text-3xl font-bold">{plan.price}</span>
                {plan.period && (
                  <span className="text-sm text-muted-foreground">{plan.period}</span>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-2.5">
              {plan.features.map((feat) => (
                <div key={feat} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 shrink-0 text-primary" />
                  <span>{feat}</span>
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button variant={plan.popular ? "default" : "outline"} className="w-full">
                {plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
