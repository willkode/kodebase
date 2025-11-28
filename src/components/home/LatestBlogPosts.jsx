import React from 'react';
import { ChevronRight, Calendar, User, ArrowUpRight, BookOpen } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "The Complete Guide to Vibe Coding in 2024",
    excerpt: "Everything you need to know about building apps with AI assistance...",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
    category: "Guide",
    author: "Will Kode",
    date: "Dec 15, 2024",
    featured: true,
    readTime: "15 min read"
  },
  {
    id: 2,
    title: "Top 10 AI Coding Tools You Should Know",
    excerpt: "A comprehensive comparison of the best AI tools for developers...",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop",
    category: "Tools",
    author: "Will Kode",
    date: "Dec 12, 2024",
    readTime: "8 min read"
  },
  {
    id: 3,
    title: "From Zero to SaaS: A Beginner's Journey",
    excerpt: "How I built my first SaaS product using vibe coding techniques...",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    category: "Tutorial",
    author: "Will Kode",
    date: "Dec 10, 2024",
    readTime: "12 min read"
  }
];

export default function LatestBlogPosts() {
  const featuredPost = posts.find(p => p.featured);
  const otherPosts = posts.filter(p => !p.featured);

  return (
    <section className="bg-[#0a0e17] py-16 lg:py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-3">
              <span className="w-8 h-[2px] bg-red-400"></span>
              ARTICLES & GUIDES
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Latest from the Blog
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-medium">
            View All Articles
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Posts Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured Post */}
          {featuredPost && (
            <div className="group relative rounded-2xl overflow-hidden bg-[#1a2332] border border-gray-800/50 hover:border-red-500/50 transition-all cursor-pointer row-span-2">
              <div className="relative h-full">
                <img 
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover min-h-[400px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/60 to-transparent"></div>
                
                {/* Featured badge */}
                <div className="absolute top-6 left-6">
                  <div className="bg-gradient-to-r from-red-500 to-rose-500 text-white font-bold px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Featured Guide
                  </div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block bg-red-500/20 text-red-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                    {featuredPost.category}
                  </span>
                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors">
                    {featuredPost.title}
                  </h3>
                  <p className="text-gray-400 mb-4 line-clamp-2">{featuredPost.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {featuredPost.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {featuredPost.date}
                    </span>
                    <span className="text-red-400">{featuredPost.readTime}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other Posts */}
          <div className="flex flex-col gap-6 h-full">
            {otherPosts.map((post) => (
              <div 
                key={post.id}
                className="group flex gap-4 rounded-xl overflow-hidden bg-[#1a2332] border border-gray-800/50 hover:border-red-500/50 transition-all cursor-pointer p-4 flex-1"
              >
                <div className="relative w-32 h-full flex-shrink-0 rounded-lg overflow-hidden">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <span className="inline-block w-fit bg-red-500/20 text-red-400 text-xs font-semibold px-2 py-0.5 rounded mb-2">
                    {post.category}
                  </span>
                  <h3 className="font-bold text-white mb-2 group-hover:text-red-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>{post.author}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-red-400 transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}