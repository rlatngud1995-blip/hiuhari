import type { MetadataRoute } from "next";
import { SITE } from "../lib/site";

/* 네이버(Yeti)·구글과 AI 검색 로봇 모두 허용 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "*", "Yeti", "Googlebot", "Bingbot", "Daumoa", "GPTBot", "OAI-SearchBot", "ChatGPT-User",
          "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended",
        ],
        allow: "/",
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
