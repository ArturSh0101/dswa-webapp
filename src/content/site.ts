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
    /** Base path of the project image in /public/images/work, saved as -800/-1400/-2000.webp sizes.
     *  Replace with real screenshots or photos (same names). */
    image: string;
    palette: [string, string];
    variant: "dashboard" | "commerce" | "mobile" | "landing";
};

export const caseVisuals: CaseVisual[] = [
    {slug: "fintech-dashboard", image: "/images/work/fintech", palette: ["#0066ff", "#b8d4ff"], variant: "dashboard"},
    {slug: "fashion-commerce", image: "/images/work/commerce", palette: ["#ff7a59", "#ffd6cc"], variant: "commerce"},
    {slug: "health-platform", image: "/images/work/health", palette: ["#00c2a8", "#bff3e8"], variant: "mobile"},
    {slug: "ai-research", image: "/images/work/ai", palette: ["#0b2a52", "#5aa2ff"], variant: "landing"},
];

/** Big hero showreel image. */
export const showreelImage = "/images/work/showreel"; // -1000/-1600/-2400.webp
/** Portrait version shown on phones. */
export const showreelMobileImage = "/images/work/showreel-mobile"; // -600/-900/-1200.webp

/** Builds a responsive srcSet: srcSet("/images/work/ai", [800, 1400]) -> "/images/work/ai-800.webp 800w, …" */
export const srcSet = (base: string, widths: number[]) => widths.map((w) => `${base}-${w}.webp ${w}w`).join(", ");

export const techStack = [
    "React", "Next.js", "TypeScript", "Node.js", "Python", "Django", "Laravel", "Vue",
    "PostgreSQL", "MongoDB", "AWS", "Google Cloud", "Docker", "Kubernetes", "Shopify", "OpenAI", "Figma",
];
