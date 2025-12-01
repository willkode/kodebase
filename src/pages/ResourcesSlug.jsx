import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { ArrowLeft } from 'lucide-react';

// Import all blog post content components
import UltimateGuide from './the-ultimate-guide-for-beginning-your-vibe-coding-journey';
import VibeCodingMindset from './the-vibe-coding-mindset-build-fast-dont-overthink';
import ChoosingTechStack from './the-complete-guide-to-choosing-your-mvp-tech-stack';
import MVPRoadmap from './how-to-create-your-first-mvp-roadmap';
import EssentialTools from './essential-tools-every-new-builder-should-have';

const blogComponents = {
  'the-ultimate-guide-for-beginning-your-vibe-coding-journey': UltimateGuide,
  'the-vibe-coding-mindset-build-fast-dont-overthink': VibeCodingMindset,
  'the-complete-guide-to-choosing-your-mvp-tech-stack': ChoosingTechStack,
  'how-to-create-your-first-mvp-roadmap': MVPRoadmap,
  'essential-tools-every-new-builder-should-have': EssentialTools,
};

export default function ResourcesSlug() {
  // Get slug from URL path
  const pathParts = window.location.pathname.split('/');
  const slug = pathParts[pathParts.length - 1];
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const BlogContent = blogComponents[slug];

  if (!BlogContent) {
    return (
      <div className="bg-[#0a0e17] min-h-screen py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Post Not Found</h1>
          <p className="text-gray-400 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link 
            to={createPageUrl('Resources')} 
            className="inline-flex items-center gap-2 text-red-400 hover:text-red-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Resources
          </Link>
        </div>
      </div>
    );
  }

  return <BlogContent />;
}