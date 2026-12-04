import type {Metadata} from "next";
import {Cta, PageHero, WorkGrid} from "@/components/site/Sections";
import {getDictionary} from "@/i18n";
import {buildMetadata} from "@/lib/seo";
import type {Locale} from "@/i18n/config";

type Props = { params: { lang: Locale } };

export function generateMetadata({params}: Props): Metadata {
    const t = getDictionary(params.lang).pages.work;
    return buildMetadata({lang: params.lang, path: "/work", title: t.metaTitle, description: t.metaDescription});
}

export default function WorkPage({params}: Props) {
    const t = getDictionary(params.lang);
    const pg = t.pages.work;
    return (
        <>
            <PageHero eyebrow={pg.eyebrow} a={pg.titleA} b={pg.titleB} lead={pg.lead}/>
            <WorkGrid lang={params.lang} t={t} showHead={false}/>
            <Cta lang={params.lang} t={t}/>
        </>
    );
}
