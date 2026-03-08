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

    let lastDrawTime = 0;
    const FRAME_INTERVAL = 150; // ~6-7 fps — slow, deliberate glitch feel

    const draw = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;

      // Throttle redraws
      if (timestamp - lastDrawTime < FRAME_INTERVAL) {
        animFrameRef.current = requestAnimationFrame(draw);
        return;
      }
      lastDrawTime = timestamp;

      const W = canvas.width;
      const H = canvas.height;

      // Dark navy base — stable color
      ctx.fillStyle = "rgb(10, 14, 26)";
      ctx.fillRect(0, 0, W, H);

      // Draw horizontal glitch bands — fewer, subtler
      let y = 0;
      while (y < H) {
        const bandH = randInt(2, 14);
        const intense = Math.random() < 0.08;
        const mid = Math.random() < 0.05;
        const offsetX = intense ? rand(-W * 0.15, W * 0.15) : rand(-10, 10);

        if (intense) {
          const r = randInt(180, 220);
          const g = randInt(40, 70);
          const b = randInt(50, 80);
          ctx.fillStyle = `rgba(${r},${g},${b},${rand(0.4, 0.7)})`;
          ctx.fillRect(offsetX, y, W * rand(0.3, 0.8), bandH);
        } else if (mid) {
          ctx.fillStyle = `rgba(${randInt(80, 140)},${randInt(10, 30)},${randInt(25, 55)},${rand(0.25, 0.5)})`;
          ctx.fillRect(offsetX, y, W * rand(0.2, 0.7), bandH);
        } else {
          ctx.fillStyle = `rgba(${randInt(8, 20)},${randInt(12, 30)},${randInt(40, 65)},${rand(0.15, 0.4)})`;
          ctx.fillRect(0, y, W, bandH);
        }

        y += bandH + randInt(1, 5);
      }

      // Scanlines overlay
      for (let sy = 0; sy < H; sy += 4) {
        ctx.fillStyle = "rgba(0,0,0,0.12)";
        ctx.fillRect(0, sy, W, 1);
      }

      // Sparse pixel noise
      const noiseCount = randInt(80, 200);
      for (let i = 0; i < noiseCount; i++) {
        const px = randInt(0, W);
        const py = randInt(0, H);
        const bright = randInt(150, 220);
        ctx.fillStyle = `rgba(${bright},${bright},${bright},${rand(0.3, 0.7)})`;
        ctx.fillRect(px, py, 1, 1);
      }

      // Occasional vertical tear
      if (Math.random() < 0.08) {
        const tx = randInt(0, W);
        ctx.fillStyle = `rgba(255,80,80,${rand(0.15, 0.4)})`;
        ctx.fillRect(tx, 0, randInt(1, 3), H);
      }

      // CRT vignette
      const vignette = ctx.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, H * 0.9);
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(1, "rgba(0,0,0,0.65)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, W, H);

      // Logo image in center — clamp size so it's visible on mobile
      const logo = logoRef.current;
      if (logo && logo.complete && logo.naturalWidth > 0) {
        const logoH = Math.max(36, Math.floor(W * 0.06));
        const logoW = (logo.naturalWidth / logo.naturalHeight) * logoH;
        const glitchOffset = Math.random() < 0.15 ? rand(-3, 3) : 0;
        
        // Red ghost
        ctx.globalAlpha = 0.3;
        ctx.drawImage(logo, W / 2 - logoW / 2 + glitchOffset + 3, H / 2 - logoH / 2 + 1, logoW, logoH);
        // Blue ghost
        ctx.globalAlpha = 0.2;
        ctx.drawImage(logo, W / 2 - logoW / 2 - glitchOffset - 3, H / 2 - logoH / 2 - 1, logoW, logoH);
        // Main logo
        ctx.globalAlpha = 0.95;
        ctx.drawImage(logo, W / 2 - logoW / 2, H / 2 - logoH / 2, logoW, logoH);
        ctx.globalAlpha = 1;
      }
      
      // Subtitle — min 12px so it's readable on mobile
      ctx.save();
      const fontSize = Math.max(12, Math.floor(W * 0.012));
      ctx.font = `${fontSize}px monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(200,200,200,0.6)";
      ctx.fillText("Connecting to KodeBase...", W / 2, H / 2 + Math.max(28, Math.floor(W * 0.045)));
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