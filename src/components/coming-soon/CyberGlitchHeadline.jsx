import React from "react";

function GlitchLine({ text, isRed }) {
  const baseColor = isRed ? "text-red-500" : "text-white";
  const ghostA = isRed ? "text-red-300/40" : "text-cyan-300/50";
  const ghostB = isRed ? "text-red-700/50" : "text-red-500/60";

  return (
    <div className="relative block">
      <span
        aria-hidden
        className={`absolute inset-0 select-none ${ghostA}`}
        style={{
          transform: "translate(-3px, 1px)",
          animation: "cyberGhost 5.2s infinite steps(2, end)",
        }}
      >
        {text}
      </span>
      <span
        aria-hidden
        className={`absolute inset-0 select-none ${ghostB}`}
        style={{
          transform: "translate(3px, -1px)",
          animation: "cyberGhost 5.2s 0.15s infinite steps(2, end)",
        }}
      >
        {text}
      </span>
      <span
        className={`relative ${baseColor}`}
        style={{ animation: "cyberJitter 5.2s infinite steps(2, end)" }}
      >
        {text}
      </span>
    </div>
  );
}

export default function CyberGlitchHeadline({ lines, redLine }) {
  return (
    <div>
      <link href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:wght@700;800;900&display=swap" rel="stylesheet" />
      <h1
        className="font-black uppercase leading-[0.92] tracking-[-0.03em]"
        style={{
          fontFamily: '"Saira Semi Condensed", sans-serif',
          fontSize: "clamp(3.2rem, 7.5vw, 6.5rem)",
          textShadow: "0 0 30px rgba(255,255,255,0.06)",
        }}
      >
        {lines.map((line) => (
          <GlitchLine key={line} text={line} isRed={false} />
        ))}
        {redLine && <GlitchLine text={redLine} isRed />}
      </h1>

      <style>{`
        @keyframes cyberGhost {
          0%, 84%, 100% { opacity: 0.7; transform: translate(0, 0); }
          85% { opacity: 0.9; transform: translate(-4px, 1px); }
          87% { opacity: 0.4; transform: translate(3px, -2px); }
          89% { opacity: 0.8; transform: translate(-2px, 1px); }
          92% { opacity: 0.6; transform: translate(1px, 0); }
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