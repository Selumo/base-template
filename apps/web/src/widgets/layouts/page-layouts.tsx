"use client";

import * as React from "react";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/shared/ui/primitives/button";
import { FieldGroup } from "@/shared/ui/primitives/field";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/shared/ui/primitives/resizable";
import { useIsMobile } from "@/shared/hooks/use-mobile";
import { cn } from "@/shared/lib/cn";

/* ============================================================================
   1. PageShell & PageHeader — 표준 서비스 내부 페이지 껍데기
   ============================================================================ */
export function PageShell({
  header,
  children,
  maxWidth = "max-w-6xl",
  className,
}: {
  header?: React.ReactNode;
  children: React.ReactNode;
  maxWidth?: string;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full px-6 py-8", maxWidth, className)}>
      {header && <div className="mb-8 border-b border-border pb-6">{header}</div>}
      <div className="space-y-6">{children}</div>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1">
        {eyebrow && <div className="text-xs font-medium text-muted-foreground">{eyebrow}</div>}
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

/* ============================================================================
   2. WorkspaceLayout — Figma / AI Studio / 에디터 3단 리사이저블 레이아웃
   ============================================================================ */
export function WorkspaceLayout({
  toolbar,
  tools,
  canvas,
  inspector,
  statusbar,
  floatingActions,
  className,
}: {
  toolbar: React.ReactNode;
  tools?: React.ReactNode;
  canvas: React.ReactNode;
  inspector?: React.ReactNode;
  statusbar?: React.ReactNode;
  floatingActions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-[640px] flex-col overflow-hidden rounded-2xl border border-border bg-background",
        className
      )}
    >
      <header className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
        {toolbar}
      </header>
      <div className="flex min-h-0 flex-1">
        {tools && (
          <aside className="flex w-12 shrink-0 flex-col items-center gap-1 border-r border-border py-2">
            {tools}
          </aside>
        )}
        <ResizablePanelGroup orientation="horizontal" className="min-w-0 flex-1">
          <ResizablePanel defaultSize={72} minSize={40}>
            <div className="relative h-full">
              <main className="h-full overflow-auto bg-muted/40 p-6">{canvas}</main>
              {floatingActions && (
                <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center px-4">
                  <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-lg">
                    {floatingActions}
                  </div>
                </div>
              )}
            </div>
          </ResizablePanel>
          {inspector && (
            <>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={28} minSize={18} maxSize={45}>
                <aside className="h-full overflow-auto bg-card p-4">{inspector}</aside>
              </ResizablePanel>
            </>
          )}
        </ResizablePanelGroup>
      </div>
      {statusbar && (
        <footer className="flex h-7 shrink-0 items-center gap-4 border-t border-border px-3 text-xs text-muted-foreground">
          {statusbar}
        </footer>
      )}
    </div>
  );
}

/* ============================================================================
   3. ListDetailLayout — 인박스 / CS / 관리자 마스터-디테일 2단 레이아웃
   ============================================================================ */
export function ListDetailLayout({
  listHeader,
  list,
  detailHeader,
  detail,
  empty,
  onBack,
  backLabel = "목록",
  className,
}: {
  listHeader?: React.ReactNode;
  list: React.ReactNode;
  detailHeader?: React.ReactNode;
  detail?: React.ReactNode;
  empty?: React.ReactNode;
  onBack?: () => void;
  backLabel?: string;
  className?: string;
}) {
  const isMobile = useIsMobile();

  const listPane = (
    <div className="flex h-full min-h-0 flex-col bg-card">
      {listHeader && <div className="shrink-0 border-b border-border p-3">{listHeader}</div>}
      <div className="min-h-0 flex-1 overflow-auto">{list}</div>
    </div>
  );

  const detailPane = (
    <div className="flex h-full min-h-0 flex-col bg-background">
      {(detailHeader || (isMobile && onBack)) && (
        <div className="flex shrink-0 items-center gap-2 border-b border-border p-3">
          {isMobile && onBack && (
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ChevronLeft className="h-4 w-4" />
              {backLabel}
            </Button>
          )}
          <div className="min-w-0 flex-1">{detailHeader}</div>
        </div>
      )}
      <div className="min-h-0 flex-1 overflow-auto p-6">
        {detail ?? <div className="flex h-full items-center justify-center">{empty}</div>}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <div className={cn("h-[560px] overflow-hidden rounded-2xl border border-border", className)}>
        {detail ? detailPane : listPane}
      </div>
    );
  }

  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className={cn("h-[560px] overflow-hidden rounded-2xl border border-border", className)}
    >
      <ResizablePanel defaultSize={34} minSize={24} maxSize={50}>
        {listPane}
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={66} minSize={40}>
        {detailPane}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

/* ============================================================================
   4. SplitViewLayout — 좌우 50:50 리사이저블 분할 (에디터+프리뷰 / 지도+리스트)
   ============================================================================ */
export function SplitViewLayout({
  left,
  right,
  defaultLeftSize = 50,
  className,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
  defaultLeftSize?: number;
  className?: string;
}) {
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className={cn(
        "h-[540px] overflow-hidden rounded-2xl border border-border bg-background",
        className
      )}
    >
      <ResizablePanel defaultSize={defaultLeftSize} minSize={25}>
        <div className="h-full overflow-auto p-6">{left}</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={100 - defaultLeftSize} minSize={25}>
        <div className="h-full overflow-auto bg-muted/30 p-6">{right}</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

/* ============================================================================
   5. ArticleLayout — 블로그 / 문서 / 가이드 읽기 레이아웃 + 우측 Sticky TOC
   ============================================================================ */
export function ArticleLayout({
  header,
  toc,
  children,
  footer,
  className,
}: {
  header: React.ReactNode;
  toc?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-6xl rounded-2xl border border-border bg-background px-6 py-10",
        className
      )}
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_220px]">
        <article className="min-w-0 space-y-6">
          <header className="space-y-3 border-b border-border pb-6">{header}</header>
          <div className="space-y-4 leading-7 text-foreground/90">{children}</div>
          {footer && <footer className="border-t border-border pt-6">{footer}</footer>}
        </article>
        {toc && (
          <aside className="hidden lg:block">
            <div className="sticky top-6 space-y-2 border-l border-border pl-4 text-xs">{toc}</div>
          </aside>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   6. FormLayout / FormSection / FormRow — 좌측 설명 · 우측 폼 + Sticky 액션바
   ============================================================================ */
export function FormLayout({
  children,
  actions,
  className,
  ...props
}: React.ComponentProps<"form"> & { actions?: React.ReactNode }) {
  return (
    <form
      className={cn(
        "flex flex-col rounded-2xl border border-border bg-background px-6 pt-6",
        className
      )}
      {...props}
    >
      <div className="flex flex-col divide-y divide-border">{children}</div>
      {actions && (
        <div className="sticky bottom-0 z-10 mt-6 flex flex-col-reverse gap-2 border-t border-border bg-background/95 py-4 backdrop-blur sm:flex-row sm:justify-end">
          {actions}
        </div>
      )}
    </form>
  );
}

export function FormSection({
  title,
  description,
  children,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 gap-4 py-8 first:pt-0 md:grid-cols-12 md:gap-8">
      <div className="space-y-1 md:col-span-4">
        <h2 className="text-base font-semibold">{title}</h2>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      <FieldGroup className="md:col-span-8 lg:max-w-2xl">{children}</FieldGroup>
    </section>
  );
}

export function FormRow({ columns = 2, children }: { columns?: 2 | 3; children: React.ReactNode }) {
  return (
    <div
      className={cn("grid grid-cols-1 gap-4", columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}
    >
      {children}
    </div>
  );
}

/* ============================================================================
   7. SettingsLayout — 좌측 설정 사이드 네비게이션 + 우측 패널
   ============================================================================ */
export function SettingsLayout({
  nav,
  children,
  className,
}: {
  nav: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-8 rounded-2xl border border-border bg-background p-6 md:grid-cols-[220px_1fr]",
        className
      )}
    >
      <aside className="space-y-1">{nav}</aside>
      <div className="min-w-0 space-y-6">{children}</div>
    </div>
  );
}

/* ============================================================================
   8. CenteredLayout — 온보딩 / 결과 / 결제 완료 / 에러 중앙 집중 레이아웃
   ============================================================================ */
export function CenteredLayout({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex min-h-[460px] w-full items-center justify-center rounded-2xl border border-border bg-muted/30 p-6",
        className
      )}
    >
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}

/* ============================================================================
   9. ToolbarLayout — 상단 액션 툴바 + 필터 + 풀폭 작업 영역 (칸반/갤러리/보드)
   ============================================================================ */
export function ToolbarLayout({
  toolbar,
  children,
  className,
}: {
  toolbar: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border border-border bg-background",
        className
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-5 py-3">
        {toolbar}
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}

/* ============================================================================
   10. LegalDocumentLayout — 이용약관 · 개인정보처리방침 표준 문서 템플릿
   ============================================================================ */
export function LegalDocumentLayout({
  title,
  effectiveDate,
  sections,
}: {
  title: string;
  effectiveDate: string;
  sections: { id: string; heading: string; body: string }[];
}) {
  return (
    <ArticleLayout
      header={
        <>
          <p className="text-xs font-medium text-muted-foreground">시행일: {effectiveDate}</p>
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        </>
      }
      toc={
        <>
          <p className="font-semibold text-foreground">목차</p>
          <ul className="space-y-1.5 text-muted-foreground">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-foreground">
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </>
      }
    >
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="space-y-2 pt-2">
          <h2 className="text-lg font-semibold text-foreground">{s.heading}</h2>
          <p className="text-sm leading-7 text-muted-foreground">{s.body}</p>
        </section>
      ))}
    </ArticleLayout>
  );
}
