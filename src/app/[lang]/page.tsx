import {Bento, Cta, Faq, Hero, Manifesto, Marquee, Models, Process, Ribbons, Stats, WorkGrid} from "@/components/site/Sections";
import {getDictionary} from "@/i18n";
import type {Locale} from "@/i18n/config";
import JsonLd from "@/components/site/JsonLd";
import {faqLd, serviceListLd} from "@/lib/seo";

export default function HomePage({params}: { params: { lang: Locale } }) {
    const p = {lang: params.lang, t: getDictionary(params.lang)};
    return (
        <>
            <JsonLd data={[serviceListLd(params.lang, p.t), faqLd(p.t.faq.items)]}/>
            <Hero {...p}/>
            <Marquee {...p}/>
            <Manifesto {...p}/>
            <Bento {...p}/>
            <Ribbons {...p}/>
            <WorkGrid {...p}/>
            <Stats {...p}/>
            <Process {...p}/>
            <Models {...p}/>
            <Faq {...p}/>
            <Cta {...p}/>
        </>
    );
}
