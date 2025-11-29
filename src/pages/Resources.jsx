import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { Search, Clock, User, ArrowRight, BookOpen } from "lucide-react";

const categories = ['All', 'Tutorials', 'Guides', 'Case Studies', 'Tips & Tricks'];

const posts = [];

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = posts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = posts.find(p => p.featured);

  return (
    <div className="bg-[#0a0e17] min-h-screen">
      <section className="relative pt-12 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
              <BookOpen className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-300">Resource Library</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Blog & Resources</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Guides, tutorials, and insights to help you build better apps faster
            </p>
          </div>

          {/* Featured Post */}
          {featuredPost && (
            <div className="grid lg:grid-cols-2 gap-8 mb-12 bg-[#1a2332] rounded-2xl overflow-hidden border border-gray-800">
              <img 
                src={featuredPost.image} 
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
              <div className="p-8 flex flex-col justify-center">
                <span className="inline-block bg-red-600 text-white text-xs px-3 py-1 rounded-full mb-4 w-fit">Featured</span>
                <span className="text-red-400 text-sm font-medium mb-2">{featuredPost.category}</span>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">{featuredPost.title}</h2>
                <p className="text-gray-400 mb-6">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 text-gray-500 text-sm mb-6">
                  <span className="flex items-center gap-1"><User className="w-4 h-4" /> {featuredPost.author}</span>
                  <span>{featuredPost.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {featuredPost.readTime}</span>
                </div>
                <Link to={createPageUrl(featuredPost.slug || 'Resources')} onClick={() => window.scrollTo(0, 0)}>
                  <Button className="bg-red-600 hover:bg-red-700 text-white w-fit">
                    Read Article <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1a2332] border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    activeCategory === category
                      ? 'bg-red-600 text-white'
                      : 'bg-[#1a2332] text-gray-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.filter(p => !p.featured).map(post => (
              <Link key={post.id} to={createPageUrl(post.slug || 'Resources')} onClick={() => window.scrollTo(0, 0)} className="bg-[#1a2332] rounded-xl overflow-hidden border border-gray-800 hover:border-red-500/50 transition-colors group cursor-pointer block">
                <div className="relative overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#0a0e17]/80 text-red-400 text-xs px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-white group-hover:text-red-400 transition-colors line-clamp-2 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-gray-500 text-xs">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}