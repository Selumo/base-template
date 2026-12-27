"use client";

import * as React from "react";
import { BarChart3, FolderKanban, Home, Plus, Settings, Users } from "lucide-react";
import { Button } from "@/shared/ui/primitives/button";
import { Badge } from "@/shared/ui/primitives/badge";
import { SearchInput } from "@/shared/ui/forms/search-input";
import { StatCard } from "@/shared/ui/advanced/stat-card";
import { DataTable } from "@/shared/ui/advanced/data-table";
import { cn } from "@/shared/lib/cn";

const NAV_ITEMS = [
  { id: "overview", label: "대시보드", icon: Home },
  { id: "projects", label: "프로젝트", icon: FolderKanban },
  { id: "users", label: "사용자", icon: Users },
  { id: "analytics", label: "분석", icon: BarChart3 },
  { id: "settings", label: "설정", icon: Settings },
];

const SAMPLE_ROWS = [
  {
    id: "1",
    name: "AI 콘텐츠 스튜디오",
    status: "Production",
    deploy: "Vercel + Turso",
    updated: "방금 전",
  },
  {
    id: "2",
    name: "사내 자동화 허브",
    status: "Staging",
    deploy: "Coolify Docker",
    updated: "2시간 전",
  },
  {
    id: "3",
    name: "모바일 Companion 앱",
    status: "Planning",
    deploy: "Expo Native",
    updated: "어제",
  },
];

/** 표준 SaaS 대시보드 쉘 배치 (사이드바 + 상단 헤더 + 검색/CTA 액션바 + 지표 + 테이블) */
export function DashboardShellBlock() {
  const [activeNav, setActiveNav] = React.useState("overview");
  const [query, setQuery] = React.useState("");

  const filtered = SAMPLE_ROWS.filter((row) =>
    row.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="grid min-h-[620px] w-full overflow-hidden rounded-2xl border border-border bg-background lg:grid-cols-[240px_1fr]">
      {/* Sidebar */}
      <aside className="flex flex-col border-r border-border bg-card p-4">
        <div className="mb-6 flex items-center justify-between px-2">
          <span className="text-base font-bold tracking-tight">Service Console</span>
          <Badge variant="secondary">v1</Badge>
        </div>
        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="mt-4 rounded-lg border border-border bg-muted/50 p-3 text-xs text-muted-foreground">
          <p className="font-medium text-foreground">Google 계정 연결됨</p>
          <p className="mt-0.5 truncate">maker@example.com</p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold">프로젝트 현황</h2>
            <p className="text-xs text-muted-foreground">
              검색바 + 주요 CTA 버튼 + KPI 카드 + 테이블의 표준 배치
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="프로젝트 검색..."
              className="w-56"
            />
            <Button>
              <Plus className="h-4 w-4" />
              새 프로젝트
            </Button>
          </div>
        </header>

        <main className="flex-1 space-y-6 p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard title="운영 중인 서비스" value="12" delta="+3" description="이번 달" />
            <StatCard title="일일 API 요청" value="48,290" delta="+18.4%" description="Hono Edge" />
            <StatCard title="자동화 실행" value="1,420" delta="+9.2%" description="n8n / MCP" />
          </div>

          <DataTable
            data={filtered}
            columns={[
              { key: "name", header: "서비스명" },
              {
                key: "status",
                header: "상태",
                render: (row) => (
                  <Badge variant={row.status === "Production" ? "default" : "secondary"}>
                    {row.status}
                  </Badge>
                ),
              },
              { key: "deploy", header: "배포 환경" },
              { key: "updated", header: "최근 업데이트" },
            ]}
          />
        </main>
      </div>
    </div>
  );
}
