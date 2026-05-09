import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { GALLERY_IMAGES } from "./GalleryImages";

export default function GalleryBlog() {
  const { data: posts = [] } = useQuery({
    queryKey: ['gallery-blog'],
    queryFn: () => base44.entities.BlogPost.filter({ status: 'published' }, '-created_date', 3),
    staleTime: 5 * 60 * 1000,
  });

  if (posts.length === 0) return null;

  return (
    <section className="relative w-full bg-black overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 opacity-25"
      >
        <img src={GALLERY_IMAGES.blogBg} alt="" className="w-full h-full object-cover" />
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
            Chapter — The Writings
          </div>
          <h2 className="font-gallery text-5xl md:text-7xl font-light text-white leading-[0.95] tracking-tight mb-6">
            Read
            <br />
            <span className="italic font-extralight text-white/80">deeper.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {posts.map((post, idx) => {
            const slug = post.slug || post.id;
            const category = (post.categories && post.categories[0]) || 'Article';
            const href = `/resources/${encodeURIComponent(category.toLowerCase())}/${slug}`;
            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
              >
                <Link to={href}>
                  <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#0a0a0a] border border-white/5">
                    {post.featured_image ? (
                      <img
                        src={post.featured_image}
                        alt={post.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 via-black to-blue-900/30" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

                    <div className="absolute inset-0 p-7 md:p-8 flex flex-col justify-end">
                      <div className="text-[10px] font-light tracking-[0.3em] text-white/60 uppercase mb-3">
                        {category}
                        {post.read_time && <span className="ml-3">{post.read_time}</span>}
                      </div>
                      <div className="flex items-end justify-between gap-3">
                        <h3 className="font-gallery text-xl md:text-2xl font-light text-white tracking-tight leading-tight line-clamp-3">
                          {post.title}
                        </h3>
                        <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 shrink-0">
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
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
          <Link to="/Resources">
            <button className="group inline-flex items-center gap-3 px-8 h-13 py-4 border border-white/20 hover:border-white/60 text-white/90 hover:text-white rounded-full transition-all">
              Read all articles
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}