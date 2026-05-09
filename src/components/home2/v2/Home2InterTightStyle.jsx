import React from "react";

/**
 * Scoped font import for the redesigned Home2 page only.
 * Loads Inter Tight + Inter and exposes them via `.home2-v2` scope.
 * Does NOT affect any other page.
 */
export default function Home2InterTightStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');

      .home2-v2 {
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
      .home2-v2 h1,
      .home2-v2 h2,
      .home2-v2 h3,
      .home2-v2 .h-display {
        font-family: 'Inter Tight', 'Inter', system-ui, sans-serif;
        letter-spacing: -0.02em;
        font-feature-settings: "ss01", "cv11";
      }
      .home2-v2 h1 { letter-spacing: -0.035em; }
      .home2-v2 .eyebrow {
        font-family: 'Inter', system-ui, sans-serif;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        font-weight: 600;
      }
    `}</style>
  );
}