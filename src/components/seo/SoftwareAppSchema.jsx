import React from "react";
import SchemaMarkup from "@/components/SchemaMarkup";
import { SITE_URL } from "./seoConfig";

export default function SoftwareAppSchema({
  name,
  description,
  url,
  price = "0",
  priceCurrency = "USD",
}) {
  if (!name || !url) return null;
  const fullUrl = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url: fullUrl,
    applicationCategory: "WebApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price, priceCurrency },
  };
  return <SchemaMarkup schema={schema} />;
}