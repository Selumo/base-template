"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/shared/lib/cn";

/** 1. 완료 체크마크 드로잉 모션 그래픽 (결제/가입/제출 완료용) */
export function SuccessCheckMotion({
  size = 64,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={cn("text-primary", className)}
    >
      <motion.circle
        cx="32"
        cy="32"
        r="28"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.3 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <motion.path
        d="M20 33.5L28.5 42L45 24"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
      />
    </svg>
  );
}

/** 2. AI / 음성 / 스트리밍 오디오 웨이브 모션 그래픽 */
export function AudioWaveMotion({ className }: { className?: string }) {
  const bars = [0.35, 0.85, 0.55, 1, 0.45, 0.75, 0.3];
  return (
    <div
      className={cn("flex h-12 items-center gap-1.5", className)}
      aria-label="AI streaming waveform"
    >
      {bars.map((peak, idx) => (
        <motion.span
          key={idx}
          className="w-1.5 rounded-full bg-primary"
          animate={{ height: ["20%", `${peak * 100}%`, "25%"] }}
          transition={{
            duration: 1.1,
            repeat: Infinity,
            repeatType: "mirror",
            delay: idx * 0.1,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/** 3. 오르빗 / 레이더 로딩 모션 그래픽 */
export function OrbitLoaderMotion({ size = 64, className }: { size?: number; className?: string }) {
  return (
    <div
      className={cn("relative flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-primary"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
      />
      <motion.span
        className="absolute inset-2.5 rounded-full border-2 border-primary/20 border-b-primary"
        animate={{ rotate: -360 }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
      />
      <motion.span
        className="h-2.5 w-2.5 rounded-full bg-primary"
        animate={{ scale: [0.8, 1.3, 0.8], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/** 4. 레이더 펄스 링 (실시간 상태 · 라이브 위치 · 동기화 표시용) */
export function PulseRadarMotion({ size = 72, className }: { size?: number; className?: string }) {
  return (
    <div
      className={cn("relative flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      {[0, 0.7, 1.4].map((delay) => (
        <motion.span
          key={delay}
          className="absolute inset-0 rounded-full border border-primary/50"
          initial={{ scale: 0.25, opacity: 0.9 }}
          animate={{ scale: 1.15, opacity: 0 }}
          transition={{ duration: 2.1, repeat: Infinity, delay, ease: "easeOut" }}
        />
      ))}
      <span className="relative h-3.5 w-3.5 rounded-full bg-primary shadow-sm" />
    </div>
  );
}

/** 5. 앰비언트 메시 오브 배경 모션 그래픽 (히어로 / AI 카드 배경용) */
export function AmbientMeshOrb({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex min-h-48 items-center justify-center overflow-hidden rounded-2xl border border-border bg-card p-6",
        className
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-12 -left-12 h-48 w-48 rounded-full bg-primary/30 blur-3xl"
        animate={{ x: [0, 40, -10, 0], y: [0, 25, 40, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-12 -bottom-12 h-52 w-52 rounded-full bg-accent-foreground/20 blur-3xl"
        animate={{ x: [0, -35, 15, 0], y: [0, -30, -10, 0], scale: [1, 0.9, 1.2, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/** 6. 데이터 파이프라인 / 자동화 연결선 모션 그래픽 (n8n · MCP · API 흐름 시각화) */
export function DataFlowMotion({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex w-full items-center justify-between gap-3 rounded-xl border border-border bg-card p-5",
        className
      )}
    >
      <div className="rounded-lg border border-border bg-muted px-3 py-2 text-xs font-semibold">
        Next.js / Expo
      </div>
      <svg
        className="h-6 flex-1 text-primary"
        viewBox="0 0 120 24"
        fill="none"
        preserveAspectRatio="none"
      >
        <path d="M0 12 H120" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
        <motion.path
          d="M0 12 H120"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeDasharray="16 104"
          animate={{ strokeDashoffset: [120, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
        />
      </svg>
      <div className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground">
        Hono API
      </div>
      <svg
        className="h-6 flex-1 text-primary"
        viewBox="0 0 120 24"
        fill="none"
        preserveAspectRatio="none"
      >
        <path d="M0 12 H120" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
        <motion.path
          d="M0 12 H120"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeDasharray="16 104"
          animate={{ strokeDashoffset: [120, 0] }}
          transition={{ duration: 1.6, delay: 0.4, repeat: Infinity, ease: "linear" }}
        />
      </svg>
      <div className="rounded-lg border border-border bg-muted px-3 py-2 text-xs font-semibold">
        Turso / n8n
      </div>
    </div>
  );
}
