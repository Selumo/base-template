import * as React from "react";
import { cn } from "@/shared/lib/cn";

export interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

/** Magic UI 스타일 Shimmer CTA 버튼 */
export function ShimmerButton({ children, className, ...props }: ShimmerButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex h-11 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-transform active:scale-[0.98]",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent animate-[shimmer-slide_2.4s_infinite]"
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}
