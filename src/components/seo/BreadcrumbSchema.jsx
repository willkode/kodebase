import React from "react";
import SchemaMarkup from "@/components/SchemaMarkup";
import { SITE_URL } from "./seoConfig";

/**
 * BreadcrumbSchema — pass items as [{ name, url }, ...]. "Home" is auto-prepended.
 */
export default function BreadcrumbSchema({ items = [] }) {
  if (!items?.length) return null;
  const trail = [{ name: "Home", url: "/" }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url?.startsWith("http") ? it.url : `${SITE_URL}${it.url}`,
    })),
  };
  return <SchemaMarkup schema={schema} />;
}