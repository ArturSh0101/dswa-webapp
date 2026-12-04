import type {Metadata} from "next";
import React from "react";
import {notFound} from "next/navigation";
import {Inter, Noto_Sans_Armenian} from "next/font/google";
import "../globals.css";
import "../../styles/site.css";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Reveal from "@/components/site/Reveal";
import BookingDialog from "@/components/site/BookingDialog";
import {getDictionary} from "@/i18n";
import {isLocale, Locale, locales} from "@/i18n/config";
import {buildMetadata, organizationLd, websiteLd} from "@/lib/seo";
import JsonLd from "@/components/site/JsonLd";

const sans = Inter({subsets: ["latin", "cyrillic"], variable: "--font-sans", display: "swap"});
// Not preloaded: the browser only downloads it when Armenian text is on the page (unicode-range).
const armenian = Noto_Sans_Armenian({subsets: ["armenian"], variable: "--font-armenian", display: "swap", preload: false});

type Props = { children: React.ReactNode; params: { lang: string } };

export const generateStaticParams = () => locales.map((lang) => ({lang}));

export function generateMetadata({params}: { params: { lang: string } }): Metadata {
    const lang = (isLocale(params.lang) ? params.lang : "en") as Locale;
    const t = getDictionary(lang);
    return {
        ...buildMetadata({lang, path: "/", title: t.meta.title, description: t.meta.description}),
        title: {default: t.meta.title, template: "%s — Diginnovain"},
        applicationName: "Diginnovain",
        themeColor: "#ffffff",
    };
}

export default function RootLayout({children, params}: Props) {
    if (!isLocale(params.lang)) notFound();
    const lang = params.lang as Locale;
    const t = getDictionary(lang);

    return (
        <html lang={lang} className={`${sans.variable} ${armenian.variable}`}>
        <head>
            {/* Enables scroll-reveal styles only when JavaScript runs, so content is never hidden without JS. */}
            <script dangerouslySetInnerHTML={{__html: "document.documentElement.classList.add('js')"}}/>
        </head>
        <body className="site">
        <JsonLd data={[organizationLd(t), websiteLd(lang, t)]}/>
        <div className="scroll-progress" aria-hidden="true"/>
        <Header lang={lang} t={t.nav} book={t.book.open}/>
        <main>{children}</main>
        <Footer lang={lang} t={t}/>
        <Reveal/>
        <BookingDialog lang={lang} t={t.book} form={t.form}/>
        </body>
        </html>
    );
}
