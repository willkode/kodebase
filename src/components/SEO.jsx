import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEO({ 
  title = "KodeBase - Master the Art of Vibe Coding",
  description = "Learn to build full-stack apps with AI, master prompt engineering, and get access to pro tools, templates, and a community of builders. Hosted by Will Kode.",
  image = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png",
  url = "https://kodebase.us",
  type = "website"
}) {
  const fullTitle = title.includes("KodeBase") ? title : `${title} | KodeBase`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="vibe coding, AI development, prompt engineering, no-code, low-code, app building, Will Kode, KodeBase" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content="@iamwillkode" />
      
      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Will Kode" />
      <link rel="canonical" href={url} />
    </Helmet>
  );
}