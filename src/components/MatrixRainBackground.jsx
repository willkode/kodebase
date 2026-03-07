import React, { useEffect, useRef } from "react";

export default function MatrixRainBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array.from({ length: columns }, () => Math.random() * -100);
    const speeds = Array.from({ length: columns }, () => 0.3 + Math.random() * 0.7);
    const chars = "01";

    const draw = () => {
      ctx.fillStyle = "rgba(8, 10, 18, 0.06)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Vary colors between red and gray tones
        const rand = Math.random();
        if (rand > 0.7) {
          const alpha = 0.3 + Math.random() * 0.7;
          ctx.fillStyle = `rgba(220, 40, 40, ${alpha})`;
        } else if (rand > 0.4) {
          const alpha = 0.15 + Math.random() * 0.4;
          ctx.fillStyle = `rgba(180, 60, 60, ${alpha})`;
        } else {
          const alpha = 0.1 + Math.random() * 0.3;
          ctx.fillStyle = `rgba(120, 130, 150, ${alpha})`;
        }

        ctx.font = `${fontSize}px monospace`;
        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += speeds[i];
      }
    };

    const interval = setInterval(draw, 45);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}