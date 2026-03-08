import React, { useEffect, useRef, useState } from "react";

export default function GlitchPreloader({ onComplete }) {
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const startTimeRef = useRef(null);
  const logoRef = useRef(null);
  const [fading, setFading] = useState(false);
  const DURATION = 2200; // ms before fade out
  const FADE_DURATION = 600;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const rand = (min, max) => Math.random() * (max - min) + min;
    const randInt = (min, max) => Math.floor(rand(min, max));

    const draw = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;

      const W = canvas.width;
      const H = canvas.height;

      // Dark navy base
      ctx.fillStyle = `rgb(${randInt(8, 14)}, ${randInt(12, 20)}, ${randInt(28, 38)})`;
      ctx.fillRect(0, 0, W, H);

      // Draw horizontal glitch bands
      const numBands = randInt(40, 80);
      let y = 0;
      while (y < H) {
        const bandH = randInt(1, 18);
        const intense = Math.random() < 0.18; // bright red band
        const mid = Math.random() < 0.08;     // medium red
        const offsetX = intense ? rand(-W * 0.4, W * 0.4) : rand(-30, 30);

        if (intense) {
          // Bright coral/red glitch stripe
          const r = randInt(220, 255);
          const g = randInt(50, 100);
          const b = randInt(60, 110);
          ctx.fillStyle = `rgba(${r},${g},${b},${rand(0.7, 1)})`;
          ctx.fillRect(offsetX, y, W * rand(0.3, 1.1), bandH);

          // Secondary shifted copy (chromatic aberration)
          ctx.fillStyle = `rgba(${r - 30},${g + 20},${b + 40},0.35)`;
          ctx.fillRect(offsetX + rand(-8, 8), y, W * rand(0.3, 1.1), bandH);
        } else if (mid) {
          // Dark crimson band
          ctx.fillStyle = `rgba(${randInt(100, 180)},${randInt(10, 40)},${randInt(30, 70)},${rand(0.4, 0.85)})`;
          ctx.fillRect(offsetX, y, W * rand(0.2, 0.9), bandH);
        } else {
          // Dark navy/blue noise band
          ctx.fillStyle = `rgba(${randInt(5, 30)},${randInt(10, 40)},${randInt(50, 90)},${rand(0.2, 0.6)})`;
          ctx.fillRect(0, y, W, bandH);
        }

        y += bandH + randInt(0, 3);
      }

      // Scanlines overlay
      for (let sy = 0; sy < H; sy += 4) {
        ctx.fillStyle = `rgba(0,0,0,${rand(0.08, 0.22)})`;
        ctx.fillRect(0, sy, W, 1);
      }

      // Random white pixel noise (static)
      const noiseCount = randInt(200, 600);
      for (let i = 0; i < noiseCount; i++) {
        const px = randInt(0, W);
        const py = randInt(0, H);
        const size = Math.random() < 0.9 ? 1 : 2;
        const bright = randInt(180, 255);
        ctx.fillStyle = `rgba(${bright},${bright},${bright},${rand(0.5, 1)})`;
        ctx.fillRect(px, py, size, size);
      }

      // Vertical tear glitch (occasional)
      if (Math.random() < 0.15) {
        const tx = randInt(0, W);
        const tw = randInt(1, 4);
        ctx.fillStyle = `rgba(255,80,80,${rand(0.3, 0.7)})`;
        ctx.fillRect(tx, 0, tw, H);
      }

      // CRT vignette
      const vignette = ctx.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, H * 0.9);
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(1, "rgba(0,0,0,0.65)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, W, H);

      // Logo image in center
      const logo = logoRef.current;
      if (logo && logo.complete && logo.naturalWidth > 0) {
        const logoH = Math.floor(W * 0.06);
        const logoW = (logo.naturalWidth / logo.naturalHeight) * logoH;
        const glitchOffset = Math.random() < 0.3 ? rand(-6, 6) : 0;
        
        // Red ghost
        ctx.globalAlpha = 0.4;
        ctx.drawImage(logo, W / 2 - logoW / 2 + glitchOffset + 4, H / 2 - logoH / 2 + 1, logoW, logoH);
        // Blue ghost
        ctx.globalAlpha = 0.25;
        ctx.drawImage(logo, W / 2 - logoW / 2 - glitchOffset - 4, H / 2 - logoH / 2 - 1, logoW, logoH);
        // Main logo
        ctx.globalAlpha = Math.random() < 0.05 ? 0.6 : 0.95;
        ctx.drawImage(logo, W / 2 - logoW / 2, H / 2 - logoH / 2, logoW, logoH);
        ctx.globalAlpha = 1;
      }
      
      // Subtitle
      ctx.save();
      ctx.font = `${Math.floor(W * 0.012)}px monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(200,200,200,0.6)";
      ctx.fillText("Connecting to KodeBase...", W / 2, H / 2 + Math.floor(W * 0.045));
      ctx.restore();

      // Trigger fade after DURATION
      if (elapsed >= DURATION && !fading) {
        setFading(true);
        setTimeout(() => onComplete && onComplete(), FADE_DURATION);
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    animFrameRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[9999]"
      style={{
        transition: `opacity ${FADE_DURATION}ms ease-out`,
        opacity: fading ? 0 : 1,
        pointerEvents: fading ? "none" : "all",
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full" />
      <img
        ref={logoRef}
        src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/b0f82202f_kode-base-logo-white.png"
        alt=""
        className="hidden"
      />
    </div>
  );
}