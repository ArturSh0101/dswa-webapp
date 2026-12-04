import {NextRequest, NextResponse} from "next/server";
import {defaultLocale, isLocale} from "@/i18n/config";

/** Picks the visitor's language: saved choice (cookie) → browser language → English. */
function pickLocale(req: NextRequest) {
    const saved = req.cookies.get("NEXT_LOCALE")?.value;
    if (saved && isLocale(saved)) return saved;

    const header: string = req.headers.get("accept-language") || "";
    const preferred = header
        .split(",")
        .map((part) => {
            const [tag, q] = part.trim().split(";q=");
            return {lang: tag.toLowerCase().slice(0, 2), q: q ? parseFloat(q) : 1};
        })
        .sort((a: { q: number }, b: { q: number }) => b.q - a.q);
    for (const p of preferred) {
        if (isLocale(p.lang)) return p.lang;
    }
    return defaultLocale;
}

export function middleware(req: NextRequest) {
    const {pathname} = req.nextUrl;
    const first = pathname.split("/")[1];
    if (isLocale(first)) return NextResponse.next();

    const url = req.nextUrl.clone();
    url.pathname = `/${pickLocale(req)}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
}

export const config = {
    // Skip API routes, Next internals and any file with an extension (images, svg, favicon…)
    matcher: ["/((?!api|_next|.*\\..*).*)"],
};
