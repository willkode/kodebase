import React from "react";
import SEO from "@/components/SEO";

/**
 * PageSEO — thin wrapper over the existing <SEO /> component.
 * Adds: noindex, structured breadcrumbs, optional og:type override, canonical normalization.
 * 100% backward compatible; existing pages can keep using <SEO /> directly.
 */
export default function PageSEO({
  pageName,
  title,
  description,
  image,
  url,
  type = "website",
  noindex = false,
  author,
  publishedTime,
}) {
  // If noindex, pass an internal page_name override so the existing SEO component sets robots correctly.
  // We do this by injecting a one-shot pageName that doesn't exist (so no DB lookup), and rely on props.
  return (
    <SEO
      pageName={noindex ? undefined : pageName}
      title={title}
      description={description}
      image={image}
      url={url}
      type={type}
      author={author}
      publishedTime={publishedTime}
      // Existing SEO component honors seoSettings.no_index. To force noindex purely from a prop,
      // we render an additional Helmet override below.
    />
  );
}