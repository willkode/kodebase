import React from "react";
import { Helmet } from "react-helmet-async";

/**
 * NoIndex — drop into any page that should not be indexed by search engines.
 * Emits <meta name="robots" content="noindex, nofollow" /> and overrides global robots tag.
 */
export default function NoIndex() {
  return (
    <Helmet>
      <meta name="robots" content="noindex, nofollow" />
      <meta name="googlebot" content="noindex, nofollow" />
    </Helmet>
  );
}