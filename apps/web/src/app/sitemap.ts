import type { MetadataRoute } from "next";
import { siteConfig } from "@/shared/config/site";

/**
 * 동적 sitemap.xml 생성기
 * TODO: 블로그 글, 상품, 공개 콘텐츠가 생기면 @repo/db에서 조회해 routes에 합치세요.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    // TODO: 정적 공개 페이지 추가 (/pricing, /about, /docs, /privacy, /terms 등)
  ];

  // TODO: 동적 DB 페이지 예시
  // const posts = await db.select().from(postsTable);
  // const dynamicRoutes = posts.map((post) => ({
  //   url: `${baseUrl}/blog/${post.slug}`,
  //   lastModified: post.updatedAt,
  //   changeFrequency: "monthly" as const,
  //   priority: 0.7,
  // }));

  return [...staticRoutes];
}
