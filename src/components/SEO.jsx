import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

export default function SEO({
  pageName,
  title: propTitle,
  description: propDescription,
  image: propImage,
  url: propUrl,
  type = 'website',
  author,
  publishedTime,
  noindex: propNoIndex = false
}) {
  const { data: seoSettings } = useQuery({
    queryKey: ['pageSEO', pageName],
    queryFn: async () => {
      if (!pageName) return null;
      const settings = await base44.entities.PageSEO.filter({ page_name: pageName });
      return settings[0] || null;
    },
    enabled: !!pageName,
    staleTime: 5 * 60 * 1000
  });

  // Use database settings if available, otherwise fall back to props or defaults
  const title = seoSettings?.title || propTitle || 'KodeBase - Master the Art of Vibe Coding';
  const description = seoSettings?.description || propDescription || 'Learn to build full-stack apps with AI, master prompt engineering, and get access to pro tools, templates, and a community of builders. Hosted by Will Kode.';
  const image = seoSettings?.image || propImage || 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png';
  const url = seoSettings?.canonical_url || propUrl || 'https://kodebase.us';
  const keywords = seoSettings?.keywords || 'vibe coding, AI development, prompt engineering, no-code, low-code, app building, Will Kode, KodeBase';
  const noIndex = propNoIndex || seoSettings?.no_index || false;

  const fullTitle = title.includes('KodeBase') ? title : `${title} | KodeBase`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      {/* Article-specific Open Graph */}
      {type === 'article' && author && <meta property="article:author" content={author} />}
      {type === 'article' && publishedTime && <meta property="article:published_time" content={new Date(publishedTime).toISOString()} />}
      {type === 'article' && <meta property="article:publisher" content="https://kodebase.us" />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content="@iamwillkode" />

      {/* Additional SEO */}
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />
      <meta name="author" content="Will Kode" />
      <link rel="canonical" href={url} />
    </Helmet>
  );
}