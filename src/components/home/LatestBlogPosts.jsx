import React from 'react';
import { ChevronRight, Calendar, User, ArrowUpRight } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "Everything I learned from this year's TwitchCon",
    excerpt: "An incredible experience meeting creators and fans from around the world...",
    image: "https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=600&h=400&fit=crop",
    category: "Events",
    author: "NekoMaGiX",
    date: "Dec 15, 2024",
    featured: true
  },
  {
    id: 2,
    title: "Watch the New Cyberpunk Pack Unboxing",
    excerpt: "Got my hands on the limited edition collector's pack...",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&h=300&fit=crop",
    category: "Unboxing",
    author: "TechGamer",
    date: "Dec 12, 2024"
  },
  {
    id: 3,
    title: "Interview with Alex from Makers of Mer",
    excerpt: "Exclusive chat with the dev team behind the hit indie game...",
    image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=300&fit=crop",
    category: "Interview",
    author: "GameReporter",
    date: "Dec 10, 2024"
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
            <div className="inline-flex items-center gap-2 text-cyan-400 text-sm font-medium mb-3">
              <span className="w-8 h-[2px] bg-cyan-400"></span>
              FROM THE BLOG
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Latest Blog Posts
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
            View All Posts
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Posts Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured Post */}
          {featuredPost && (
            <div className="group relative rounded-2xl overflow-hidden bg-[#1a2332] border border-gray-800/50 hover:border-cyan-500/50 transition-all cursor-pointer row-span-2">
              <div className="relative h-full">
                <img 
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover min-h-[400px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/60 to-transparent"></div>
                
                {/* TwitchCon logo overlay */}
                <div className="absolute top-6 left-6">
                  <div className="bg-[#9146FF] text-white font-bold px-4 py-2 rounded-lg text-lg">
                    twitch<span className="text-[#FFD700]">CON</span>
                  </div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block bg-cyan-500/20 text-cyan-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                    {featuredPost.category}
                  </span>
                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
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
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other Posts */}
          <div className="space-y-6">
            {otherPosts.map((post) => (
              <div 
                key={post.id}
                className="group flex gap-4 rounded-xl overflow-hidden bg-[#1a2332] border border-gray-800/50 hover:border-cyan-500/50 transition-all cursor-pointer p-4"
              >
                <div className="relative w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <span className="inline-block w-fit bg-purple-500/20 text-purple-400 text-xs font-semibold px-2 py-0.5 rounded mb-2">
                    {post.category}
                  </span>
                  <h3 className="font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>{post.author}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-cyan-400 transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}