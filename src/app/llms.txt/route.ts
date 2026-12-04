import {company, siteUrl} from "@/content/site";
import {getDictionary} from "@/i18n";
import {url} from "@/lib/seo";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain Markdown summary for AI assistants (ChatGPT, Claude, Perplexity…),
 * following the llms.txt convention: who we are, what we do, and where the key pages are.
 */
export function GET() {
    const t = getDictionary("en");
    const lines = [
        `# ${company.name}`,
        "",
        `> ${t.meta.description}`,
        "",
        `${company.name} (${company.legalName}) is a full-cycle web development and AI engineering company. ` +
        "We work with startups and established businesses as a project team or as a dedicated team extending theirs. " +
        "The website is available in English, Armenian and Russian.",
        "",
        "## Services",
        ...t.services.items.map((s) =>
            `- [${s.title}](${url("en", `/services/${s.id}`)}): ${s.short} Who it's for: ${s.audience.join("; ")}.` +
            (s.compareText ? ` ${s.compareTitle}: ${s.compareText}` : "")
        ),
        "",
        "## Engagement models",
        ...t.models.items.map((m) => `- ${m.title}: ${m.best}. ${m.points.join("; ")}.`),
        "",
        "## How we work",
        ...t.process.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`),
        "",
        "## FAQ",
        ...t.faq.items.map((f) => `- **${f.q}** ${f.a}`),
        "",
        "## Key pages",
        `- [Home](${url("en")})`,
        `- [Services](${url("en", "/services")})`,
        `- [Case studies](${url("en", "/work")})`,
        `- [About](${url("en", "/about")})`,
        `- [Contact](${url("en", "/contact")})`,
        `- Armenian version: ${url("hy")} · Russian version: ${url("ru")}`,
        "",
        "## Contact",
        `- Email: ${company.email}`,
        `- Address: ${company.address}`,
        `- Website: ${siteUrl}`,
        "",
    ];
    return new Response(lines.join("\n"), {
        headers: {"Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=86400"},
    });
}
