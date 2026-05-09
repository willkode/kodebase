import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Play, ArrowRight } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { GALLERY_IMAGES } from "./GalleryImages";

const getYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/);
  return match ? match[1] : null;
};

export default function GalleryVideos() {
  const { data: videos = [] } = useQuery({
    queryKey: ['gallery-videos'],
    queryFn: () => base44.entities.Video.filter({ status: 'published' }, '-created_date', 3),
    staleTime: 5 * 60 * 1000,
  });

  if (videos.length === 0) return null;

  return (
    <section className="relative w-full bg-black overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 opacity-25"
      >
        <img src={GALLERY_IMAGES.videosBg} alt="" className="w-full h-full object-cover" />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />

      <div className="relative max-w-[1300px] mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <div className="text-[10px] font-light tracking-[0.4em] text-white/60 uppercase mb-6">
            Chapter — The Films
          </div>
          <h2 className="font-gallery text-5xl md:text-7xl font-light text-white leading-[0.95] tracking-tight mb-6">
            Watch
            <br />
            <span className="italic font-extralight text-white/80">and learn.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {videos.map((video, idx) => {
            const ytId = getYouTubeId(video.youtube_url);
            const thumb = video.cover_image || (ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : null);
            return (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
              >
                <a href={video.youtube_url} target="_blank" rel="noopener noreferrer">
                  <div className="group relative aspect-video overflow-hidden rounded-2xl bg-[#0a0a0a] border border-white/5">
                    {thumb && (
                      <img
                        src={thumb}
                        alt={video.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                        <Play className="w-6 h-6 ml-1" fill="currentColor" />
                      </div>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-6">
                      {video.category && (
                        <div className="text-[10px] font-light tracking-[0.3em] text-white/60 uppercase mb-2">
                          {video.category}
                        </div>
                      )}
                      <h3 className="font-gallery text-lg md:text-xl font-light text-white tracking-tight leading-tight line-clamp-2">
                        {video.title}
                      </h3>
                    </div>
                  </div>
                </a>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <Link to="/Videos">
            <button className="group inline-flex items-center gap-3 px-8 h-13 py-4 border border-white/20 hover:border-white/60 text-white/90 hover:text-white rounded-full transition-all">
              See all videos
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}