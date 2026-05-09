import React from "react";
import SchemaMarkup from "@/components/SchemaMarkup";
import { SITE_URL, SITE_NAME } from "./seoConfig";

export default function ServiceSchema({
  name,
  description,
  url,
  price,
  priceCurrency = "USD",
  serviceType,
}) {
  if (!name || !url) return null;
  const fullUrl = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: serviceType || name,
    provider: { "@type": "ProfessionalService", name: SITE_NAME, url: SITE_URL },
    url: fullUrl,
  };
  if (price !== undefined && price !== null && price !== "") {
    schema.offers = { "@type": "Offer", price: String(price), priceCurrency };
  }
  return <SchemaMarkup schema={schema} />;
}