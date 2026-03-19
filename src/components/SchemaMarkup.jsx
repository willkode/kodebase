import { Helmet } from 'react-helmet-async';

/**
 * Injects a JSON-LD structured data schema into the <head>.
 * Pass any valid Schema.org object or @graph array.
 */
export default function SchemaMarkup({ schema }) {
  if (!schema) return null;
  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}