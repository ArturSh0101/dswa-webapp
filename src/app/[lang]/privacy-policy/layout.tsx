import React from "react";
import type {Metadata} from "next";
import type {Locale} from "@/i18n/config";
import {buildMetadata} from "@/lib/seo";

export function generateMetadata({params}: { params: { lang: Locale } }): Metadata {
    return buildMetadata({
        lang: params.lang,
        path: "/privacy-policy",
        title: "Privacy policy",
        description: "Privacy policy of Diginnovain LLC.",
    });
}

export default function LegalLayout({children}: { children: React.ReactNode }) {
    return <div className="legal-page">{children}</div>;
}
