"use client";

import * as React from "react";
import {
  Bell,
  ChevronRight,
  Compass,
  Home,
  Plus,
  Search,
  Settings,
  Sparkles,
  User,
} from "lucide-react";
import { Badge } from "@/shared/ui/primitives/badge";
import { Button } from "@/shared/ui/primitives/button";
import { Card, CardContent } from "@/shared/ui/primitives/card";
import { Switch } from "@/shared/ui/primitives/switch";
import { cn } from "@/shared/lib/cn";

/** iOS / Android 공통 390×844 모바일 디바이스 프레임 (Safe Area + 상태바 + 홈 인디케이터) */
function MobileDeviceFrame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <Badge variant="secondary">{title}</Badge>
      <div className="relative flex h-[760px] w-[375px] flex-col overflow-hidden rounded-[44px] border-[8px] border-foreground/90 bg-background text-foreground shadow-xl">
        {/* Status Bar & Dynamic Island */}
        <div className="flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold">
          <span>9:41</span>
          <div className="h-5 w-24 rounded-full bg-foreground" />
          <span>5G 100%</span>
        </div>

        {/* Screen Body */}
        <div className="flex flex-1 flex-col overflow-hidden">{children}</div>

        {/* Home Indicator */}
        <div className="flex justify-center py-2">
          <div className="h-1 w-32 rounded-full bg-foreground/30" />
        </div>
      </div>
    </div>
  );
}

const TABS = [
  { id: "home", label: "홈", icon: Home },
  { id: "explore", label: "탐색", icon: Compass },
  { id: "profile", label: "마이", icon: User },
  { id: "settings", label: "설정", icon: Settings },
] as const;

/** 모바일 네이티브 앱 홈 + 하단 탭바 + FAB 배치 (Expo / React Native Reusables 스타일) */
export function MobileHomeAppBlock() {
  const [activeTab, setActiveTab] = React.useState<(typeof TABS)[number]["id"]>("home");

  return (
    <MobileDeviceFrame title="Mobile Native · Home + Bottom Tab Bar">
      {/* Large Title Top Bar */}
      <header className="flex items-center justify-between px-5 pt-2 pb-3">
        <div>
          <p className="text-xs text-muted-foreground">안녕하세요, Maker님</p>
          <h1 className="text-xl font-bold tracking-tight">오늘의 요약</h1>
        </div>
        <button
          type="button"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-secondary text-secondary-foreground"
          aria-label="알림"
        >
          <Bell className="h-4 w-4" />
        </button>
      </header>

      {/* Native Search Pill */}
      <div className="px-5 pb-3">
        <div className="flex h-10 items-center gap-2 rounded-full bg-muted px-4 text-sm text-muted-foreground">
          <Search className="h-4 w-4" />
          <span>서비스, 항목 검색...</span>
        </div>
      </div>

      {/* Scrollable Feed */}
      <div className="flex-1 space-y-3 overflow-y-auto px-5 pb-4">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs opacity-80">이번 주 활성 지표</span>
              <Sparkles className="h-4 w-4" />
            </div>
            <p className="mt-1 text-2xl font-bold">₩1,284,000</p>
            <p className="mt-1 text-xs opacity-80">지난주 대비 +18.4% 상승</p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="p-3.5">
              <p className="text-xs text-muted-foreground">신규 가입</p>
              <p className="mt-1 text-lg font-bold">142</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3.5">
              <p className="text-xs text-muted-foreground">자동화 실행</p>
              <p className="mt-1 text-lg font-bold">89건</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-2 pt-1">
          <p className="text-xs font-semibold text-muted-foreground">최근 활동</p>
          {["Google 로그인 완료", "n8n 일일 리포트 발송", "Turso DB 백업 성공"].map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm"
            >
              <span className="font-medium">{item}</span>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        type="button"
        className="absolute right-5 bottom-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
        aria-label="새 항목 추가"
      >
        <Plus className="h-5 w-5" />
      </button>

      {/* Bottom Tab Bar */}
      <nav className="grid grid-cols-4 border-t border-border bg-card/95 px-2 pt-2 pb-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex cursor-pointer flex-col items-center gap-0.5 py-1 text-[10px] font-medium",
                active ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </MobileDeviceFrame>
  );
}

/** 모바일 네이티브 온보딩 + Google 소셜 로그인 화면 */
export function MobileOnboardingBlock() {
  return (
    <MobileDeviceFrame title="Mobile Native · Onboarding & Google Auth">
      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="pt-10 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
            <Sparkles className="h-8 w-8" />
          </div>
          <Badge variant="secondary">Expo Native Ready</Badge>
          <h2 className="mt-4 text-2xl font-bold tracking-tight">
            웹과 앱을 하나의
            <br />
            디자인 시스템으로
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            동일한 Hono API와 Google 계정으로 모바일에서도 끊김 없이 이어서 작업하세요.
          </p>
        </div>

        <div className="space-y-3 pb-4">
          <Button size="lg" className="w-full rounded-xl">
            Google 계정으로 계속하기
          </Button>
          <Button variant="ghost" size="sm" className="w-full text-muted-foreground">
            둘러보기
          </Button>
        </div>
      </div>
    </MobileDeviceFrame>
  );
}

/** 모바일 네이티브 설정 리스트 (iOS Inset Grouped List 패턴) */
export function MobileSettingsBlock() {
  const [pushOn, setPushOn] = React.useState(true);
  const [biometricOn, setBiometricOn] = React.useState(false);

  return (
    <MobileDeviceFrame title="Mobile Native · Grouped Settings">
      <header className="border-b border-border px-5 py-3">
        <h1 className="text-lg font-bold">설정</h1>
      </header>

      <div className="flex-1 space-y-5 overflow-y-auto bg-muted/40 p-4">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
            <div>
              <p className="text-sm font-medium">푸시 알림</p>
              <p className="text-xs text-muted-foreground">중요 이벤트 실시간 수신</p>
            </div>
            <Switch checked={pushOn} onCheckedChange={setPushOn} />
          </div>
          <div className="flex items-center justify-between px-4 py-3.5">
            <div>
              <p className="text-sm font-medium">Face ID / 지문 잠금</p>
              <p className="text-xs text-muted-foreground">앱 실행 시 생체 인증</p>
            </div>
            <Switch checked={biometricOn} onCheckedChange={setBiometricOn} />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card text-sm">
          {[
            "연결된 Google 계정",
            "Chatwoot 고객센터 문의",
            "이용약관 및 개인정보처리방침",
            "앱 버전 v1.0.0",
          ].map((row, idx) => (
            <div
              key={row}
              className={cn(
                "flex items-center justify-between px-4 py-3.5",
                idx !== 0 && "border-t border-border"
              )}
            >
              <span>{row}</span>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </div>
    </MobileDeviceFrame>
  );
}
