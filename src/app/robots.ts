import type { MetadataRoute } from "next";

// Everything is open to all crawlers. The AI search and assistant bots are listed by name so the
// policy is explicit: they may read the site, which is what lets ChatGPT, Perplexity, Claude and
// Google's AI features cite MaxGreen pages in answers.
const AI_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_BOTS, allow: "/" },
    ],
    sitemap: "https://www.maxgreenenergy.com.pk/sitemap.xml",
  };
}
