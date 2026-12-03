import type {Metadata} from "next";
import React from "react";
import {notFound} from "next/navigation";
import {Inter, JetBrains_Mono, Noto_Sans_Armenian} from "next/font/google";
import "../globals.css";
import "../../styles/site.css";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Reveal from "@/components/site/Reveal";
import {getDictionary} from "@/i18n";
import {isLocale, Locale, locales} from "@/i18n/config";

const sans = Inter({subsets: ["latin", "cyrillic"], variable: "--font-sans", display: "swap"});
const armenian = Noto_Sans_Armenian({subsets: ["armenian"], variable: "--font-armenian", display: "swap"});
const mono = JetBrains_Mono({subsets: ["latin", "cyrillic"], variable: "--font-mono", display: "swap"});

type Props = { children: React.ReactNode; params: { lang: string } };

export const generateStaticParams = () => locales.map((lang) => ({lang}));

export function generateMetadata({params}: { params: { lang: string } }): Metadata {
    const lang = (isLocale(params.lang) ? params.lang : "en") as Locale;
    const t = getDictionary(lang);
    const languages: Record<string, string> = {};
    locales.forEach((l) => (languages[l] = `/${l}`));
    return {
        metadataBase: new URL("https://www.diginnovain.com"),
        title: {default: t.meta.title, template: "%s — Diginnovain"},
        description: t.meta.description,
        alternates: {canonical: `/${lang}`, languages},
        openGraph: {type: "website", siteName: "Diginnovain", title: t.meta.title, description: t.meta.description, locale: lang},
        robots: {index: true, follow: true},
        themeColor: "#ffffff",
    };
}

export default function RootLayout({children, params}: Props) {
    if (!isLocale(params.lang)) notFound();
    const lang = params.lang as Locale;
    const t = getDictionary(lang);

    return (
        <html lang={lang} className={`${sans.variable} ${armenian.variable} ${mono.variable}`}>
        <head>
            {/* Enables scroll-reveal styles only when JavaScript runs, so content is never hidden without JS. */}
            <script dangerouslySetInnerHTML={{__html: "document.documentElement.classList.add('js')"}}/>
        </head>
        <body className="site">
        <div className="scroll-progress" aria-hidden="true"/>
        <div className="cursor-glow" aria-hidden="true"/>
        <Header lang={lang} t={t.nav}/>
        <main>{children}</main>
        <Footer lang={lang} t={t}/>
        <Reveal/>
        </body>
        </html>
    );
}
