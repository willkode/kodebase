import React, { useState, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Play, Clock, Eye, Filter, Search } from "lucide-react";

const categories = ['All', 'Tutorials', 'Live Streams', 'App Builds', 'Prompt Engineering', 'Marketing'];

const videos = [
  {
    id: 1,
    title: "Building a SaaS App in 2 Hours with AI",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=340&fit=crop",
    duration: "2:14:32",
    views: "12.4K",
    category: "App Builds",
    date: "2 days ago",
    featured: true
  },
  {
    id: 2,
    title: "Prompt Engineering Masterclass",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=340&fit=crop",
    duration: "1:45:00",
    views: "8.2K",
    category: "Prompt Engineering",
    date: "5 days ago"
  },
  {
    id: 3,
    title: "From Zero to MVP: Complete Guide",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=340&fit=crop",
    duration: "3:22:15",
    views: "15.1K",
    category: "Tutorials",
    date: "1 week ago"
  },
  {
    id: 4,
    title: "Live Build: Task Management App",
    thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=340&fit=crop",
    duration: "1:58:44",
    views: "6.7K",
    category: "Live Streams",
    date: "1 week ago"
  },
  {
    id: 5,
    title: "Marketing Your App: Growth Strategies",
    thumbnail: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&h=340&fit=crop",
    duration: "52:30",
    views: "4.3K",
    category: "Marketing",
    date: "2 weeks ago"
  },
  {
    id: 6,
    title: "AI Tools Every Developer Needs",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=340&fit=crop",
    duration: "38:15",
    views: "9.8K",
    category: "Tutorials",
    date: "2 weeks ago"
  },
  {
    id: 7,
    title: "Building Mobile Apps with Vibe Coding",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=340&fit=crop",
    duration: "1:25:00",
    views: "5.2K",
    category: "App Builds",
    date: "3 weeks ago"
  },
  {
    id: 8,
    title: "Advanced Prompt Techniques",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=340&fit=crop",
    duration: "1:10:22",
    views: "7.1K",
    category: "Prompt Engineering",
    date: "3 weeks ago"
  }
];

export default function Videos() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVideos = useMemo(() => videos.filter(video => {
    const matchesCategory = activeCategory === 'All' || video.category === activeCategory;
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [activeCategory, searchQuery]);

  const featuredVideo = videos.find(v => v.featured);

  return (
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero */}
      <section className="relative pt-12 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Video Library</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Learn vibe coding through tutorials, live streams, and complete app builds
            </p>
          </div>

          {/* Featured Video */}
          {featuredVideo && (
            <div className="relative rounded-2xl overflow-hidden mb-12 group cursor-pointer">
              <img 
                src={featuredVideo.thumbnail} 
                alt={featuredVideo.title}
                className="w-full aspect-video object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-red-600/90 hover:bg-red-600 rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                  <Play className="w-8 h-8 text-white fill-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block bg-red-600 text-white text-xs px-3 py-1 rounded-full mb-3">Featured</span>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{featuredVideo.title}</h2>
                <div className="flex items-center gap-4 text-gray-300 text-sm">
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {featuredVideo.duration}</span>
                  <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {featuredVideo.views} views</span>
                  <span>{featuredVideo.date}</span>
                </div>
              </div>
            </div>
          )}

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search videos..."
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

          {/* Video Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredVideos.filter(v => !v.featured).map(video => (
              <div key={video.id} className="group cursor-pointer">
                <div className="relative rounded-xl overflow-hidden mb-3">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 bg-red-600/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <h3 className="font-semibold text-white group-hover:text-red-400 transition-colors line-clamp-2 mb-2">
                  {video.title}
                </h3>
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                  <span>{video.views} views</span>
                  <span>•</span>
                  <span>{video.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}