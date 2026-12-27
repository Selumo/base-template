import * as React from "react";
import { cn } from "@/shared/lib/cn";

export interface BorderBeamCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/** Magic UI 스타일 회전 보더 빔 카드 */
export function BorderBeamCard({ children, className, ...props }: BorderBeamCardProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl p-[1.5px]", className)} {...props}>
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0_260deg,var(--primary)_320deg,transparent_360deg)] animate-[border-beam-spin_6s_linear_infinite]"
      />
      <div className="relative z-10 h-full w-full rounded-[calc(var(--radius)+2px)] bg-card p-6 text-card-foreground">
        {children}
      </div>
    </div>
  );
}
