---
name: seo-geo-aeo
description: "서비스 배포 전 SEO, OpenGraph, GEO(AI 검색 최적화), AEO(답변 엔진 최적화) 설정을 점검하고 업데이트합니다. 사용자가 'SEO 체크해줘', 'OG 설정해줘', 'llms.txt 업데이트해줘', 'GEO/AEO 점검해줘' 등을 요청할 때 사용합니다."
---

# seo-geo-aeo (Base Template)

## 점검 체크리스트
1. **`apps/web/src/shared/config/site.ts`**:
   - 서비스명, 한 줄 소개(`tagline`), 설명(`description`), `url`, `ogImage`(`/og-image.png`), `organization`, `faqs`의 `TODO`가 실제 서비스 내용으로 교체되었는가?
2. **OpenGraph & Twitter (`apps/web/src/app/layout.tsx`)**:
   - `metadataBase`, `title.template`, `openGraph.images` (1200×630px), `twitter.card` 확인
   - `/public/og-image.png` 또는 동적 `opengraph-image.tsx` 존재 여부 확인
3. **크롤러 & 색인 (`robots.ts`, `sitemap.ts`)**:
   - 일반 크롤러 및 AI 크롤러(`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) 정책 확인
   - 공개 동적 페이지가 `sitemap.ts`에 포함되었는가?
4. **GEO / AEO (`public/llms.txt`, `public/llms-full.txt`, `shared/seo/json-ld.tsx`)**:
   - AI 검색엔진이 서비스를 정확히 인용할 수 있도록 `llms.txt`와 `FAQPage` JSON-LD가 최신 제품 정보와 일치하는가?
