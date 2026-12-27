import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Activity, Cpu, Database } from "lucide-react";
import { StatCard } from "@/shared/ui/advanced/stat-card";
import { EmptyState } from "@/shared/ui/advanced/empty-state";
import { DataTable } from "@/shared/ui/advanced/data-table";
import { Badge } from "@/shared/ui/primitives/badge";
import { ShimmerButton } from "@/shared/ui/motion/shimmer-button";
import { BorderBeamCard } from "@/shared/ui/motion/border-beam-card";

function AdvancedAndMotionCatalog() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Stat Cards</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            title="월간 활성 유저"
            value="24,810"
            delta="+14.2%"
            description="지난달 대비"
            icon={<Activity className="h-4 w-4" />}
          />
          <StatCard
            title="Turso 읽기"
            value="1.2M"
            delta="+8.1%"
            description="이번 주"
            icon={<Database className="h-4 w-4" />}
          />
          <StatCard
            title="평균 응답 속도"
            value="18ms"
            delta="-12%"
            trend="down"
            description="Hono Edge"
            icon={<Cpu className="h-4 w-4" />}
          />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Motion Effects (Magic UI style)</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col items-start justify-center gap-4 rounded-xl border border-border bg-card p-6">
            <h3 className="text-base font-semibold">Shimmer CTA Button</h3>
            <p className="text-sm text-muted-foreground">
              랜딩 페이지 메인 CTA에 강조 효과를 줍니다.
            </p>
            <ShimmerButton>지금 바로 시작하기</ShimmerButton>
          </div>
          <BorderBeamCard>
            <Badge className="mb-2">Featured</Badge>
            <h3 className="text-base font-semibold">Border Beam Card</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              현재 테마의 <code>--primary</code> 컬러가 카드 테두리를 따라 부드럽게 회전합니다.
            </p>
          </BorderBeamCard>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Data Table &amp; Empty State</h2>
        <DataTable
          data={[
            { id: "1", endpoint: "GET /api/health", target: "Coolify Docker", status: "200 OK" },
            {
              id: "2",
              endpoint: "POST /api/internal/webhook",
              target: "n8n / MCP",
              status: "200 OK",
            },
          ]}
          columns={[
            { key: "endpoint", header: "엔드포인트" },
            { key: "target", header: "호출 주체" },
            {
              key: "status",
              header: "상태",
              render: (r) => <Badge variant="secondary">{r.status}</Badge>,
            },
          ]}
        />
        <EmptyState
          title="아직 생성된 워크플로우가 없습니다"
          description="n8n 또는 MCP 예약작업을 연결하면 여기에 실행 로그가 표시됩니다."
          actionLabel="첫 워크플로우 연결하기"
        />
      </section>
    </div>
  );
}

const meta: Meta = {
  title: "UI/Advanced & Motion",
  component: AdvancedAndMotionCatalog,
};

export default meta;
type Story = StoryObj;

export const Catalog: Story = {};
