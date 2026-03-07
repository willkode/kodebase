import React, { useEffect, useRef, useState } from "react";

export default function GlitchPreloader({ onComplete }) {
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const startTimeRef = useRef(null);
  const hoodImgRef = useRef(null);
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

      // Draw hooded figure
      if (hoodImgRef.current && hoodImgRef.current.complete) {
        const img = hoodImgRef.current;
        const imgH = H * 0.75;
        const imgW = (img.naturalWidth / img.naturalHeight) * imgH;
        const imgX = W / 2 - imgW / 2;
        const imgY = H - imgH + H * 0.05;
        const glitch = Math.random() < 0.15 ? rand(-4, 4) : 0;
        ctx.save();
        ctx.globalAlpha = 0.92;
        ctx.drawImage(img, imgX + glitch, imgY, imgW, imgH);
        // chromatic red ghost
        ctx.globalAlpha = 0.18;
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = "rgba(255,40,40,1)";
        ctx.fillRect(imgX + glitch + 3, imgY, imgW, imgH);
        ctx.restore();
      }

      // Logo above figure
      const logoText = "KODEBASE";
      const glitchOffset = Math.random() < 0.3 ? rand(-6, 6) : 0;
      ctx.save();
      ctx.font = `bold ${Math.floor(W * 0.045)}px monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const textY = H * 0.18;
      // Red ghost
      ctx.fillStyle = "rgba(255,60,60,0.5)";
      ctx.fillText(logoText, W / 2 + glitchOffset + 3, textY + 1);
      // Blue ghost
      ctx.fillStyle = "rgba(60,60,255,0.3)";
      ctx.fillText(logoText, W / 2 - glitchOffset - 3, textY - 1);
      // Main white
      ctx.fillStyle = Math.random() < 0.05 ? "rgba(255,80,80,1)" : "rgba(255,255,255,0.95)";
      ctx.fillText(logoText, W / 2, textY);
      // Subtitle
      ctx.font = `${Math.floor(W * 0.012)}px monospace`;
      ctx.fillStyle = "rgba(200,200,200,0.7)";
      ctx.fillText("SIGNAL ACQUIRING...", W / 2, textY + Math.floor(W * 0.032));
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
    </div>
  );
}