import type {MetadataRoute} from "next";
import {siteUrl} from "@/content/site";

/**
 * Search engines and AI assistants are explicitly welcome.
 * - OAI-SearchBot / ChatGPT-User: ChatGPT search and browsing
 * - Claude-SearchBot / Claude-User: Claude search and browsing
 * - PerplexityBot / Perplexity-User: Perplexity
 * - GPTBot / ClaudeBot / Google-Extended / Applebot-Extended: AI model training —
 *   allowed so assistants "know" the company; change to disallow if you prefer not to be in training data.
 */
const aiAgents = [
    "OAI-SearchBot", "ChatGPT-User", "GPTBot",
    "Claude-SearchBot", "Claude-User", "ClaudeBot",
    "PerplexityBot", "Perplexity-User",
    "Google-Extended", "Applebot-Extended", "Bingbot", "Googlebot",
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            ...aiAgents.map((userAgent) => ({userAgent, allow: "/", disallow: "/api/"})),
            {userAgent: "*", allow: "/", disallow: "/api/"},
        ],
        sitemap: `${siteUrl}/sitemap.xml`,
        host: siteUrl,
    };
}
