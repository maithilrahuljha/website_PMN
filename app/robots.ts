import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * robots.txt — open to all crawlers, explicitly including LLM/AI bots
 * (GEO: we WANT generative engines to index and cite this site).
 */
export default function robots(): MetadataRoute.Robots {
  const aiBots = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-Web",
    "anthropic-ai",
    "PerplexityBot",
    "Google-Extended",
    "CCBot",
    "Bytespider",
    "Meta-ExternalAgent",
    "Applebot-Extended",
    "Amazonbot",
  ];

  return {
    rules: [
      // AI / LLM crawlers — explicitly allowed for generative search visibility
      ...aiBots.map((userAgent) => ({ userAgent, allow: "/" as const })),
      // Everyone else
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
