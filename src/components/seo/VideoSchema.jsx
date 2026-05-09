import React from "react";
import SchemaMarkup from "@/components/SchemaMarkup";
import { SITE_NAME } from "./seoConfig";

function youTubeIdFromUrl(url) {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([\w-]{11})/);
  return m ? m[1] : null;
}

export default function VideoSchema({ video, videos }) {
  const list = videos || (video ? [video] : []);
  if (!list.length) return null;

  const build = (v) => {
    const ytId = youTubeIdFromUrl(v.youtube_url);
    return {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: v.title,
      description: v.description || v.title,
      thumbnailUrl: v.cover_image || (ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : undefined),
      embedUrl: ytId ? `https://www.youtube.com/embed/${ytId}` : v.youtube_url,
      url: v.youtube_url,
      uploadDate: v.created_date || v.uploadDate,
      publisher: { "@type": "Organization", name: SITE_NAME },
    };
  };

  return (
    <>
      {list.map((v, i) => (
        <SchemaMarkup key={i} schema={build(v)} />
      ))}
    </>
  );
}