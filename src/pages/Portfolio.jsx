import React from "react";
import { ExternalLink } from "lucide-react";
import SEO from "@/components/SEO";

// Edit this list to add or update your apps.
const apps = [
  {
    title: "Sample App",
    description: "Replace this with a short description of an app you've built and what it does.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=60",
    tags: ["React", "Base44", "AI"],
    url: "https://kodebase.us"
  }
];

export default function Portfolio() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="Portfolio"
        title="Portfolio — Apps Built by Will Kode"
        description="A showcase of apps built by Will Kode and the KodeBase team."
      />

      {/* Hero */}
      <section className="relative pt-20 pb-12 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px]" />
        <div className="container mx-auto px-6 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Portfolio
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
              A collection of apps and tools built with AI, Base44, and a 30-year background in software.
            </p>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {apps.map((app, i) => (
              <div
                key={i}
                className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden flex flex-col hover:border-gray-700 transition-colors"
              >
                {app.image && (
                  <div className="aspect-video bg-[#0d1117] overflow-hidden">
                    <img
                      src={app.image}
                      alt={app.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-white font-bold text-lg mb-2">{app.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 flex-1">{app.description}</p>
                  {app.tags && app.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {app.tags.map((tag, j) => (
                        <span
                          key={j}
                          className="bg-[#0d1117] border border-gray-800 text-gray-300 text-xs rounded-full px-3 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {app.url && (
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 text-sm font-semibold"
                    >
                      View Live <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}