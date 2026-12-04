import type {Metadata} from "next";
import {company, siteUrl} from "@/content/site";
import {defaultLocale, Locale, locales} from "@/i18n/config";
import type {Dictionary} from "@/i18n";

const ogLocale: Record<Locale, string> = {en: "en_US", hy: "hy_AM", ru: "ru_RU"};

/** Absolute URL for a page in a language: url("hy", "/services") -> https://…/hy/services */
export const url = (lang: Locale, path = "/") => `${siteUrl}/${lang}${path === "/" ? "" : path}`;

/**
 * Page metadata with canonical URL, hreflang alternates for every language (+ x-default),
 * Open Graph and Twitter cards. Use in every page's generateMetadata.
 */
export function buildMetadata({lang, path = "/", title, description, absoluteTitle = false}: {
    lang: Locale;
    path?: string;
    title: string;
    description: string;
    absoluteTitle?: boolean;
}): Metadata {
    const languages: Record<string, string> = {};
    locales.forEach((l) => (languages[l] = url(l, path)));
    languages["x-default"] = url(defaultLocale, path);
    return {
        metadataBase: new URL(siteUrl),
        title: absoluteTitle ? {absolute: title} : title,
        description,
        alternates: {canonical: url(lang, path), languages},
        openGraph: {
            type: "website",
            siteName: company.name,
            title,
            description,
            url: url(lang, path),
            locale: ogLocale[lang],
            alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
            images: [{url: "/og.png", width: 1200, height: 630, alt: company.name}],
        },
        twitter: {card: "summary_large_image", title, description, images: ["/og.png"]},
        robots: {index: true, follow: true, googleBot: {index: true, follow: true, "max-image-preview": "large"}},
    };
}

/* ---------------- Structured data (JSON-LD) ---------------- */

const orgId = `${siteUrl}/#organization`;

export const organizationLd = (t: Dictionary) => {
    const sameAs = company.socials.map((s) => s.href).filter((h) => !/^https:\/\/www\.(linkedin|youtube)\.com\/?$/.test(h));
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": orgId,
        name: company.name,
        legalName: company.legalName,
        url: siteUrl,
        logo: `${siteUrl}/images/logo-diginnovain.svg`,
        email: company.email,
        description: t.meta.description,
        address: {
            "@type": "PostalAddress",
            streetAddress: "8 The Green STE A",
            addressLocality: "Dover",
            addressRegion: "DE",
            postalCode: "19901",
            addressCountry: "US",
        },
        areaServed: "Worldwide",
        knowsLanguage: ["en", "hy", "ru"],
        knowsAbout: [
            "Web application development", "Agentic AI development", "AI agents", "AI integration",
            "LLM integration", "SaaS development", "UI/UX design", "E-commerce development",
            "Dedicated development teams", "Software outsourcing",
        ],
        contactPoint: [{"@type": "ContactPoint", contactType: "sales", email: company.email, availableLanguage: ["English", "Armenian", "Russian"]}],
        ...(sameAs.length ? {sameAs} : {}),
    };
};

export const websiteLd = (lang: Locale, t: Dictionary) => ({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: company.name,
    description: t.meta.description,
    inLanguage: lang,
    publisher: {"@id": orgId},
});

export const serviceLd = (lang: Locale, s: Dictionary["services"]["items"][number]) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url(lang, `/services/${s.id}`)}#service`,
    name: s.title,
    serviceType: s.title,
    description: `${s.short} ${s.description}`,
    url: url(lang, `/services/${s.id}`),
    provider: {"@id": orgId},
    areaServed: "Worldwide",
    inLanguage: lang,
    audience: {"@type": "Audience", audienceType: s.audience.join("; ")},
    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: s.title,
        itemListElement: s.deliverables.map((d) => ({"@type": "Offer", itemOffered: {"@type": "Service", name: d}})),
    },
});

export const serviceListLd = (lang: Locale, t: Dictionary) => ({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.services.eyebrow,
    itemListElement: t.services.items.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: url(lang, `/services/${s.id}`),
        name: s.title,
    })),
});

export const faqLd = (items: { q: string; a: string }[]) => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({"@type": "Question", name: f.q, acceptedAnswer: {"@type": "Answer", text: f.a}})),
});

export const breadcrumbLd = (items: { name: string; url: string }[]) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({"@type": "ListItem", position: i + 1, name: it.name, item: it.url})),
});
