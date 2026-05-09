import React from "react";
import SchemaMarkup from "@/components/SchemaMarkup";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "./seoConfig";

export default function ArticleSchema({
  headline,
  description,
  url,
  image,
  author = "Will Kode",
  datePublished,
  dateModified,
}) {
  if (!headline || !url) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description: description || headline,
    datePublished: datePublished || new Date().toISOString(),
    dateModified: dateModified || datePublished || new Date().toISOString(),
    author: { "@type": "Person", name: author },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: DEFAULT_OG_IMAGE },
    },
    url: url.startsWith("http") ? url : `${SITE_URL}${url}`,
    image: image || DEFAULT_OG_IMAGE,
    mainEntityOfPage: { "@type": "WebPage", "@id": url.startsWith("http") ? url : `${SITE_URL}${url}` },
  };
  return <SchemaMarkup schema={schema} />;
}