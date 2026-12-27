import * as React from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/shared/ui/primitives/button";

export interface NavbarBlockProps {
  brandName?: string;
  links?: { label: string; href: string }[];
}

const DEFAULT_LINKS = [
  { label: "기능", href: "#features" },
  { label: "요금제", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

/** 표준 상단 네비게이션 바 배치 (로고 + 메뉴 + 로그인/시작 CTA) */
export function NavbarBlock({ brandName = "MyService", links = DEFAULT_LINKS }: NavbarBlockProps) {
  return (
    <header className="flex h-16 w-full items-center justify-between rounded-xl border border-border bg-card/80 px-6 backdrop-blur">
      <div className="flex items-center gap-2 font-bold tracking-tight">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Sparkles className="h-4 w-4" />
        </span>
        <span>{brandName}</span>
      </div>

      <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
        {links.map((link) => (
          <a key={link.label} href={link.href} className="transition-colors hover:text-foreground">
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm">
          로그인
        </Button>
        <Button size="sm">무료로 시작</Button>
      </div>
    </header>
  );
}
