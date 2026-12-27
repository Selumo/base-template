import * as React from "react";
import { Sparkles } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

/** 표준 푸터 배치 블록 */
export function FooterBlock({ brandName = "MyService" }: { brandName?: string }) {
  return (
    <footer className="rounded-2xl border border-border bg-card px-8 py-10 text-sm">
      <div className="grid gap-8 md:grid-cols-4">
        <div className="space-y-3 md:col-span-2">
          <div className="flex items-center gap-2 font-bold">
            <Sparkles className="h-4 w-4 text-primary" />
            {brandName}
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
            Next.js, Hono, Turso, FSD, Storybook, Expo 확장을 위한 프로덕션 베이스 템플릿입니다.
          </p>
        </div>
        <div className="space-y-2">
          <p className="font-semibold">제품</p>
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            <li>
              <a href="#features" className="hover:text-foreground">
                기능 소개
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-foreground">
                요금제
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-foreground">
                자주 묻는 질문
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-2">
          <p className="font-semibold">정책</p>
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            <li>
              <a href="/terms" className="hover:text-foreground">
                이용약관
              </a>
            </li>
            <li>
              <a href="/privacy" className="hover:text-foreground">
                개인정보처리방침
              </a>
            </li>
            <li>
              <a href="/llms.txt" className="hover:text-foreground">
                llms.txt (AI)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground">
        © {CURRENT_YEAR} {brandName}. All rights reserved.
      </div>
    </footer>
  );
}
