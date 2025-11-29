import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { ChevronRight, BookOpen, Eye } from "lucide-react";

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const formatViews = (views) => {
  if (views >= 1000000) return (views / 1000000).toFixed(1) + 'M';
  if (views >= 1000) return (views / 1000).toFixed(1) + 'K';
  return views.toString();
};

// Only real blog posts that exist
const posts = [
  {
    id: 0,
    title: "The Ultimate Guide for Beginning Your Vibe Coding Journey",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=400&fit=crop",
    readTime: "25 min",
    views: 8300,
    category: "Guide",
    color: "from-red-500 to-rose-500",
    slug: "the-ultimate-guide-for-beginning-your-vibe-coding-journey",
    date: "2024-11-29",
    type: "post"
  },
  {
    id: 1,
    title: "The Vibe Coding Mindset — Build Fast, Don't Overthink",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=300&h=400&fit=crop",
    readTime: "20 min",
    views: 6100,
    category: "Mindset",
    color: "from-purple-500 to-pink-500",
    slug: "the-vibe-coding-mindset-build-fast-dont-overthink",
    date: "2024-11-30",
    type: "post"
  },
  {
    id: 2,
    title: "Picking Your Platform — Why Base44 Is the Best Choice for Beginners",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=400&fit=crop",
    readTime: "25 min",
    views: 5200,
    category: "Guide",
    color: "from-blue-500 to-cyan-500",
    slug: "the-complete-guide-to-choosing-your-mvp-tech-stack",
    date: "2024-12-01",
    type: "post"
  },
  {
    id: 3,
    title: "How to Create Your First MVP Roadmap — The Simple 3-Step System",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&h=400&fit=crop",
    readTime: "20 min",
    views: 4200,
    category: "Guide",
    color: "from-green-500 to-emerald-500",
    slug: "how-to-create-your-first-mvp-roadmap",
    date: "2024-12-02",
    type: "post"
  },
  {
    id: 4,
    title: "Essential Tools Every New Builder Should Have",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300&h=400&fit=crop",
    readTime: "25 min",
    views: 3800,
    category: "Tools",
    color: "from-orange-500 to-amber-500",
    slug: "essential-tools-every-new-builder-should-have",
    date: "2024-12-03",
    type: "post"
  }
];

export default function TopStreamedGames() {
  const [viewCounts, setViewCounts] = useState({});

  // Simulate real-time view counter
  useEffect(() => {
    const initialCounts = {};
    posts.forEach(p => { initialCounts[`post-${p.id}`] = p.views; });
    setViewCounts(initialCounts);

    const interval = setInterval(() => {
      setViewCounts(prev => {
        const updated = { ...prev };
        const keys = Object.keys(updated);
        const randomKey = keys[Math.floor(Math.random() * keys.length)];
        if (randomKey) {
          updated[randomKey] = updated[randomKey] + Math.floor(Math.random() * 3) + 1;
        }
        return updated;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#0a0e17] py-16 lg:py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-3">
              <span className="w-8 h-[2px] bg-red-400"></span>
              LATEST CONTENT
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Recent Blog Posts
            </h2>
          </div>
          <Link to={createPageUrl('Resources')} className="hidden md:flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-medium">
            View All
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {posts
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5)
            .map((post) => (
            <Link 
              key={post.id}
              to={createPageUrl(post.slug || 'Resources')}
              className="group relative rounded-xl overflow-hidden bg-[#1a2332] border border-gray-800/50 hover:border-red-500/50 transition-all hover:scale-105 hover:shadow-xl hover:shadow-red-500/10 cursor-pointer"
            >
              <div className="aspect-[3/4] relative">
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${post.color} opacity-0 group-hover:opacity-30 transition-opacity`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent"></div>
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 bg-red-600/90 rounded-full flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                <div className="absolute top-3 right-3 bg-black/70 text-white text-xs font-medium px-2 py-1 rounded flex items-center gap-1">
                  <BookOpen className="w-3 h-3" />
                  {post.readTime}
                </div>
                
                <div className="absolute top-3 left-3 bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded">
                  Blog
                </div>
                
                <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs font-medium px-2 py-1 rounded">
                  {post.category}
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-white mb-1 group-hover:text-red-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-500 mb-2">{formatDate(post.date)}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Eye className="w-3 h-3" />
                  <span>{formatViews(viewCounts[`post-${post.id}`] || post.views)} views</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile view all */}
        <Link to={createPageUrl('Resources')} className="md:hidden w-full mt-6 flex items-center justify-center gap-2 text-red-400 hover:text-red-300 transition-colors font-medium py-3 border border-red-500/30 rounded-lg">
          View All Posts
          <ChevronRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}