import React from "react";
import { Helmet } from "react-helmet-async";
import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryProblem from "@/components/gallery/GalleryProblem";
import GalleryPaths from "@/components/gallery/GalleryPaths";
import GalleryServices from "@/components/gallery/GalleryServices";
import GalleryTools from "@/components/gallery/GalleryTools";
import GalleryVideos from "@/components/gallery/GalleryVideos";
import GalleryBlog from "@/components/gallery/GalleryBlog";
import GalleryProof from "@/components/gallery/GalleryProof";
import GalleryProcess from "@/components/gallery/GalleryProcess";
import GalleryAbout from "@/components/gallery/GalleryAbout";
import GalleryFinale from "@/components/gallery/GalleryFinale";

export default function Gallery() {
  return (
    <div className="bg-black">
      <Helmet>
        <title>Gallery — A Cinematic AI Experience | KodeBase</title>
        <meta name="description" content="A cinematic, AI-designed visual journey through Will Kode's work, services, and process." />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter+Tight:wght@200;300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <style>{`
        .font-gallery { font-family: 'Inter Tight', 'Space Grotesk', system-ui, -apple-system, sans-serif; }
      `}</style>

      <GalleryHero />
      <GalleryProblem />
      <GalleryPaths />
      <GalleryServices />
      <GalleryTools />
      <GalleryVideos />
      <GalleryBlog />
      <GalleryProof />
      <GalleryProcess />
      <GalleryAbout />
      <GalleryFinale />
    </div>
  );
}