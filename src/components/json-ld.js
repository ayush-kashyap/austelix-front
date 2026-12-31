/** Structured data for search engines and AI assistants. Renders nothing visible. */
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}
