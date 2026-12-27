"use client";

import React from "react";
import Script from "next/script";

declare global {
  interface Window {
    umami?: {
      track: (eventName: string, data?: Record<string, string | number | boolean>) => void;
    };
  }
}

/**
 * Umami 웹 애널리틱스 로더
 * .env에 NEXT_PUBLIC_UMAMI_SCRIPT_URL과 NEXT_PUBLIC_UMAMI_WEBSITE_ID가 설정된 경우에만 자동 로드됩니다.
 */
export function UmamiAnalytics() {
  const scriptUrl = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;
  const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

  if (!scriptUrl || !websiteId) return null;

  return <Script src={scriptUrl} data-website-id={websiteId} strategy="afterInteractive" />;
}

/** 커스텀 이벤트 트래킹 헬퍼 (예: trackUmamiEvent("signup_google_click", { plan: "pro" })) */
export function trackUmamiEvent(
  eventName: string,
  data?: Record<string, string | number | boolean>
) {
  if (typeof window !== "undefined" && window.umami) {
    window.umami.track(eventName, data);
  }
}
