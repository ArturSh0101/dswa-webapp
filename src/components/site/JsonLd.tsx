/** Renders structured data for search engines and AI assistants. */
const JsonLd = ({data}: { data: object | object[] }) => (
    <script
        type="application/ld+json"
        // "<" is escaped so content can never close the script tag
        dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g, "\\u003c")}}
    />
);

export default JsonLd;
