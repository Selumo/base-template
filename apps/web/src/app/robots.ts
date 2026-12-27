import type { MetadataRoute } from "next";
import { siteConfig } from "@/shared/config/site";

/**
 * 검색엔진 + AI 검색 크롤러(GEO/AEO) robots.txt 정책
 * TODO: 비공개 어드민/대시보드 경로가 생기면 disallow에 추가하세요.
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/dashboard/private/"],
      },
      // GEO / AEO: AI 검색엔진 크롤러 명시적 허용 (원치 않는 봇은 disallow로 전환)
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
        ],
        allow: ["/", "/llms.txt", "/llms-full.txt"],
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
