import React from "react";
import SchemaMarkup from "@/components/SchemaMarkup";
import { SITE_URL, DEFAULT_OG_IMAGE } from "./seoConfig";

export default function ProductSchema({
  name,
  description,
  url,
  image,
  price,
  priceCurrency = "USD",
  availability = "https://schema.org/InStock",
}) {
  if (!name || !url) return null;
  const fullUrl = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: image || DEFAULT_OG_IMAGE,
    url: fullUrl,
  };
  if (price !== undefined && price !== null && price !== "") {
    schema.offers = {
      "@type": "Offer",
      price: String(price),
      priceCurrency,
      availability,
      url: fullUrl,
    };
  }
  return <SchemaMarkup schema={schema} />;
}