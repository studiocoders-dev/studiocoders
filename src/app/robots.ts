import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://studiocoders.dev";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/cdn-cgi/",
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
          "Bingbot",
          "facebookexternalhit",
          "Facebot",
          "Twitterbot",
          "LinkedInBot",
        ],
        allow: "/",
        disallow: "/cdn-cgi/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
