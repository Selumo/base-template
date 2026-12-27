import type { Metadata } from "next";
import { siteConfig } from "@/shared/config/site";
import { DefaultSiteJsonLd } from "@/shared/seo/json-ld";
import { IntegrationsProvider } from "@/shared/integrations/provider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  // TODO: 서비스 핵심 키워드 추가
  keywords: ["SaaS", "Next.js", "Hono", "Turso"],
  alternates: {
    canonical: "/",
    // TODO: 다국어 지원 시 언어별 URL 추가
    // languages: {
    //   "ko-KR": "/ko",
    //   "en-US": "/en",
    // },
  },

  // ── OpenGraph (카카오톡 · 슬랙 · 디스코드 · 페이스북 · 링크드인 미리보기) ──
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    // alternateLocale: ["en_US"], // TODO: 영문 지원 시 활성화
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        // TODO: /public/og-image.png (1200x630) 교체 또는 app/opengraph-image.tsx 동적 생성
        url: siteConfig.ogImage,
        width: siteConfig.ogImageWidth,
        height: siteConfig.ogImageHeight,
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
        // type: "image/png",
      },
    ],
  },

  // ── Twitter / X Card ──
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    // site: siteConfig.twitterHandle,    // TODO: 공식 계정 핸들 설정
    creator: siteConfig.twitterHandle,
    images: [siteConfig.ogImage],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: siteConfig.verification.google
    ? {
        google: siteConfig.verification.google,
        // other: { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION ?? "" },
      }
    : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={siteConfig.language}
      data-theme="modern-minimal"
      data-font="pretendard"
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <DefaultSiteJsonLd />
      </head>
      <body>
        {children}
        <IntegrationsProvider />
      </body>
    </html>
  );
}
