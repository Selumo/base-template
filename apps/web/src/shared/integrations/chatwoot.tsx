"use client";

import React from "react";
import Script from "next/script";

declare global {
  interface Window {
    chatwootSettings?: {
      hideMessageBubble?: boolean;
      position?: "left" | "right";
      locale?: string;
      type?: "standard" | "expanded_bubble";
    };
    chatwootSDK?: {
      run: (config: { websiteToken: string; baseUrl: string }) => void;
    };
    $chatwoot?: {
      setUser: (
        identifier: string,
        user: { email?: string; name?: string; avatar_url?: string }
      ) => void;
      toggle: (state?: "open" | "close") => void;
      reset: () => void;
    };
  }
}

/**
 * Chatwoot CS 라이브 채팅 위젯
 * .env에 NEXT_PUBLIC_CHATWOOT_BASE_URL과 NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN을 넣으면 즉시 활성화됩니다.
 */
export function ChatwootWidget() {
  const baseUrl = process.env.NEXT_PUBLIC_CHATWOOT_BASE_URL?.replace(/\/$/, "");
  const websiteToken = process.env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN;

  if (!baseUrl || !websiteToken) return null;

  return (
    <Script
      id="chatwoot-sdk"
      src={`${baseUrl}/packs/js/sdk.js`}
      strategy="afterInteractive"
      onLoad={() => {
        window.chatwootSettings = {
          position: "right",
          locale: "ko",
          type: "standard",
        };
        window.chatwootSDK?.run({ websiteToken, baseUrl });
      }}
    />
  );
}

/** 로그인된 Google 유저 정보를 Chatwoot 상담 세션에 연동 */
export function identifyChatwootUser(user: {
  id: string;
  email: string;
  name?: string;
  image?: string;
}) {
  if (typeof window !== "undefined" && window.$chatwoot) {
    window.$chatwoot.setUser(user.id, {
      email: user.email,
      name: user.name,
      avatar_url: user.image,
    });
  }
}
