import React, { useState, useEffect, useRef } from "react";

export default function GlitchDigit({ value, fontSize, style }) {
  const [isGlitching, setIsGlitching] = useState(false);
  const prevRef = useRef(value);

  useEffect(() => {
    if (value !== prevRef.current) {
      prevRef.current = value;
      setIsGlitching(true);
      const id = setTimeout(() => setIsGlitching(false), 350);
      return () => clearTimeout(id);
    }
  }, [value]);

  return (
    <span
      className="font-black text-white tabular-nums relative inline-block"
      style={{
        fontSize,
        textShadow: isGlitching
          ? "0 0 20px rgba(255,255,255,0.7), 2px 0 rgba(220,40,40,0.8), -2px 0 rgba(0,180,255,0.6)"
          : "0 0 20px rgba(255,255,255,0.5)",
        lineHeight: 1,
        ...style,
      }}
    >
      {/* Main digit */}
      <span
        style={{
          display: "inline-block",
          animation: isGlitching ? "glitchDigitJitter 0.35s steps(3) both" : "none",
        }}
      >
        {value}
      </span>

      {/* Red ghost (chromatic aberration) */}
      {isGlitching && (
        <span
          aria-hidden
          className="absolute top-0 left-0 tabular-nums"
          style={{
            color: "rgba(220,40,40,0.7)",
            clipPath: "polygon(0 0, 100% 0, 100% 45%, 0 45%)",
            animation: "glitchDigitRedShift 0.35s steps(2) both",
            mixBlendMode: "screen",
          }}
        >
          {value}
        </span>
      )}

      {/* Cyan ghost */}
      {isGlitching && (
        <span
          aria-hidden
          className="absolute top-0 left-0 tabular-nums"
          style={{
            color: "rgba(0,180,255,0.5)",
            clipPath: "polygon(0 55%, 100% 55%, 100% 100%, 0 100%)",
            animation: "glitchDigitCyanShift 0.35s steps(2) both",
            mixBlendMode: "screen",
          }}
        >
          {value}
        </span>
      )}

      {/* Horizontal slice bar */}
      {isGlitching && (
        <span
          aria-hidden
          className="absolute left-0 right-0 pointer-events-none"
          style={{
            top: "40%",
            height: "3px",
            background: "rgba(220,40,40,0.5)",
            animation: "glitchDigitBar 0.35s steps(4) both",
          }}
        />
      )}

      <style>{`
        @keyframes glitchDigitJitter {
          0% { transform: translate(0, 0); }
          20% { transform: translate(-2px, 1px); }
          40% { transform: translate(3px, -1px); }
          60% { transform: translate(-1px, 2px); }
          80% { transform: translate(2px, -1px); }
          100% { transform: translate(0, 0); }
        }
        @keyframes glitchDigitRedShift {
          0% { transform: translateX(0); opacity: 0; }
          15% { transform: translateX(4px); opacity: 0.8; }
          40% { transform: translateX(-3px); opacity: 0.6; }
          70% { transform: translateX(2px); opacity: 0.4; }
          100% { transform: translateX(0); opacity: 0; }
        }
        @keyframes glitchDigitCyanShift {
          0% { transform: translateX(0); opacity: 0; }
          15% { transform: translateX(-4px); opacity: 0.7; }
          40% { transform: translateX(3px); opacity: 0.5; }
          70% { transform: translateX(-2px); opacity: 0.3; }
          100% { transform: translateX(0); opacity: 0; }
        }
        @keyframes glitchDigitBar {
          0% { opacity: 0; transform: scaleX(0); }
          20% { opacity: 1; transform: scaleX(1.2); }
          50% { opacity: 0.6; transform: scaleX(0.8); }
          80% { opacity: 0.3; transform: scaleX(1); }
          100% { opacity: 0; transform: scaleX(0); }
        }
      `}</style>
    </span>
  );
}