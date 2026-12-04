import type {MetadataRoute} from "next";
import {getDictionary} from "@/i18n";
import {locales} from "@/i18n/config";
import {url} from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();
    const pages: { path: string; priority: number }[] = [
        {path: "/", priority: 1},
        {path: "/services", priority: 0.9},
        {path: "/work", priority: 0.8},
        {path: "/about", priority: 0.7},
        {path: "/contact", priority: 0.8},
        {path: "/privacy-policy", priority: 0.2},
        {path: "/terms", priority: 0.2},
    ];
    getDictionary("en").services.items.forEach((s) => pages.push({path: `/services/${s.id}`, priority: 0.9}));

    const entries: MetadataRoute.Sitemap = [];
    locales.forEach((lang) =>
        pages.forEach((p) =>
            entries.push({url: url(lang, p.path), lastModified: now, changeFrequency: "monthly", priority: p.priority})
        )
    );
    return entries;
}
