/**
 * Language-independent site data. All translatable text lives in src/i18n/dictionaries/*.ts
 */

export const company = {
    name: "Diginnovain",
    legalName: "Diginnovain LLC",
    email: "hello@diginnovainllc.com",
    address: "8 The Green STE A, Dover, Delaware 19901, USA",
    rating: "4.9", // SAMPLE — replace with your real rating
    socials: [
        {label: "LinkedIn", href: "https://www.linkedin.com/"},
        {label: "YouTube", href: "https://www.youtube.com/"},
    ],
};

/** Visual settings for each case study, in the same order as `work.items` in the dictionaries. */
export type CaseVisual = {
    slug: string;
    /** Large project image in /public/images/work — replace with real screenshots or photos. */
    image: string;
    palette: [string, string];
    variant: "dashboard" | "commerce" | "mobile" | "landing";
};

export const caseVisuals: CaseVisual[] = [
    {slug: "fintech-dashboard", image: "/images/work/fintech.webp", palette: ["#0066ff", "#b8d4ff"], variant: "dashboard"},
    {slug: "fashion-commerce", image: "/images/work/commerce.webp", palette: ["#ff7a59", "#ffd6cc"], variant: "commerce"},
    {slug: "health-platform", image: "/images/work/health.webp", palette: ["#00c2a8", "#bff3e8"], variant: "mobile"},
    {slug: "ai-research", image: "/images/work/ai.webp", palette: ["#0b2a52", "#5aa2ff"], variant: "landing"},
];

/** Big hero showreel image. */
export const showreelImage = "/images/work/showreel.webp";

export const techStack = [
    "React", "Next.js", "TypeScript", "Node.js", "Python", "Django", "Laravel", "Vue",
    "PostgreSQL", "MongoDB", "AWS", "Google Cloud", "Docker", "Kubernetes", "Shopify", "OpenAI", "Figma",
];
