const env: Record<string, string | undefined> = typeof process !== "undefined" ? process.env : {};

/**
 * 서비스 전역 메타데이터 · SEO · GEO · AEO 중앙 설정
 * 새 프로젝트 복제 후 아래 TODO 항목만 수정하면 layout, robots, sitemap, JSON-LD에 일괄 반영됩니다.
 */
export const siteConfig = {
  // TODO: 서비스 이름 및 한 줄 소개 변경
  name: "MyService",
  shortName: "MyService",
  tagline: "아이디어를 하루 만에 프로덕션으로",
  description:
    "Next.js, Hono, Turso, FSD, Storybook 기반으로 빠르게 구축하는 프로덕션 서비스입니다.",
  url: env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  locale: "ko_KR",
  language: "ko",

  // TODO: OpenGraph (OG) / 소셜 공유 설정
  // 1) public/og-image.png (권장: 1200x630px, 1.91:1 비율, 300KB 이하) 파일 배치
  // 2) 동적 OG 이미지가 필요하면 src/app/opengraph-image.tsx (next/og ImageResponse) 생성
  ogImage: "/og-image.png",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterHandle: "@myservice",

  // TODO: 검색엔진 소유권 확인 코드 (Google Search Console, Naver Search Advisor 등)
  verification: {
    google: env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    // naver: env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION ?? "",
  },

  // TODO: GEO / AEO용 브랜드·조직 정보 (JSON-LD Organization & SoftwareApplication에 반영)
  organization: {
    name: "MyService Inc.",
    email: "support@example.com",
    logo: "/logo.png",
    sameAs: [
      // "https://github.com/your-org",
      // "https://x.com/your-handle",
    ] as string[],
  },

  // TODO: AEO(Answer Engine Optimization) 핵심 FAQ — 랜딩 FAQ 블록과 FAQPage JSON-LD에 동시 사용
  faqs: [
    {
      question: "이 서비스는 어떤 문제를 해결하나요?",
      answer:
        "반복적인 초기 셋업 없이 아이디어를 빠르게 검증하고 프로덕션으로 출시할 수 있게 도와줍니다.",
    },
    {
      question: "로그인은 어떻게 하나요?",
      answer: "Google 계정 소셜 로그인을 통해 별도 회원가입 절차 없이 3초 만에 시작할 수 있습니다.",
    },
    {
      question: "무료로 시작할 수 있나요?",
      answer:
        "네, Starter 플랜으로 무료로 시작하고 필요할 때 Pro 또는 Scale 플랜으로 업그레이드할 수 있습니다.",
    },
  ],
} as const;
