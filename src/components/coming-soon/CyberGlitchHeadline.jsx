import React from "react";

export default function CyberGlitchHeadline({ lines }) {
  return (
    <div className="space-y-1 md:space-y-2">
      {lines.map((line, index) => (
        <div key={line} className="relative inline-block">
          <span
            aria-hidden
            className="absolute inset-0 select-none text-cyan-300/70"
            style={{ transform: "translate(-4px, 1px)", animation: `cyberGhost 5.2s ${index * 0.2}s infinite steps(2, end)` }}
          >
            {line}
          </span>
          <span
            aria-hidden
            className="absolute inset-0 select-none text-red-500/80"
            style={{ transform: "translate(4px, -1px)", animation: `cyberGhost 5.2s ${index * 0.26}s infinite steps(2, end)` }}
          >
            {line}
          </span>
          <h1
            className="relative font-black uppercase leading-[0.84] tracking-[-0.05em] text-white"
            style={{
              fontFamily: '"Arial Narrow", "Helvetica Neue Condensed", "Roboto Condensed", sans-serif',
              fontSize: "clamp(3rem, 7vw, 6rem)",
              textShadow: "0 0 24px rgba(255,255,255,0.08)",
              animation: `cyberJitter 5.2s ${index * 0.18}s infinite steps(2, end)`,
            }}
          >
            {line}
          </h1>
        </div>
      ))}

      <style>{`
        @keyframes cyberGhost {
          0%, 84%, 100% { opacity: 0.85; transform: translate(0, 0); }
          85% { opacity: 0.95; transform: translate(-5px, 1px); }
          87% { opacity: 0.55; transform: translate(4px, -2px); }
          89% { opacity: 0.9; transform: translate(-3px, 2px); }
          92% { opacity: 0.72; transform: translate(2px, 0); }
        }
        @keyframes cyberJitter {
          0%, 84%, 100% { transform: translate(0, 0); }
          85% { transform: translate(1px, 0); }
          87% { transform: translate(-1px, 1px); }
          90% { transform: translate(2px, -1px); }
          92% { transform: translate(0, 0); }
        }
      `}</style>
    </div>
  );
}