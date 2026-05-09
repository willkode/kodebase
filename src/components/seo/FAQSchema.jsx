import React from "react";
import SchemaMarkup from "@/components/SchemaMarkup";

/**
 * FAQSchema — pass items as [{ q, a }, ...].
 */
export default function FAQSchema({ items = [] }) {
  if (!items?.length) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return <SchemaMarkup schema={schema} />;
}