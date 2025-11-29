import React, { useEffect, useRef } from 'react';

export default function TwitterFeed() {
  const embedRef = useRef(null);

  useEffect(() => {
    // Load Twitter widget script
    if (window.twttr) {
      window.twttr.widgets.load(embedRef.current);
    } else {
      const script = document.createElement('script');
      script.src = 'https://platform.twitter.com/widgets.js';
      script.async = true;
      script.charset = 'utf-8';
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section className="bg-gradient-to-b from-[#0f1923] to-[#1a2942] py-16 lg:py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-[#1DA1F2] text-sm font-medium mb-3">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            COMMUNITY BUZZ
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Latest from @iamwillkode
          </h2>
        </div>

        {/* Twitter Timeline Embed */}
        <div ref={embedRef} className="flex justify-center">
          <a 
            className="twitter-timeline" 
            data-theme="dark"
            data-width="600"
            data-height="600"
            data-chrome="noheader nofooter noborders transparent"
            href="https://twitter.com/iamwillkode?ref_src=twsrc%5Etfw"
          >
            Loading tweets...
          </a>
        </div>

        {/* Follow CTA */}
        <div className="text-center mt-10">
          <a 
            href="https://twitter.com/iamwillkode" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1DA1F2] hover:bg-[#1a8cd8] text-white px-6 py-3 rounded-full font-semibold transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            Follow @iamwillkode
          </a>
        </div>
      </div>
    </section>
  );
}