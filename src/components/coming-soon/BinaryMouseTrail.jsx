import React, { useEffect, useRef } from "react";

export default function BinaryMouseTrail() {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const mouse = useRef({ x: -100, y: -100 });
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current.x = e.clientX - rect.left;
      mouse.current.y = e.clientY - rect.top;

      // Spawn particles
      for (let i = 0; i < 3; i++) {
        particles.current.push({
          x: mouse.current.x + (Math.random() - 0.5) * 30,
          y: mouse.current.y + (Math.random() - 0.5) * 10,
          char: Math.random() > 0.5 ? "1" : "0",
          opacity: 0.7 + Math.random() * 0.3,
          vy: 1 + Math.random() * 2.5,
          vx: (Math.random() - 0.5) * 0.8,
          size: 10 + Math.random() * 8,
          life: 1,
          decay: 0.008 + Math.random() * 0.012,
        });
      }

      // Cap particles
      if (particles.current.length > 200) {
        particles.current = particles.current.slice(-200);
      }
    };

    canvas.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      particles.current.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;
        p.life -= p.decay;

        if (p.life > 0) {
          ctx.font = `${p.size}px "Courier New", monospace`;
          ctx.fillStyle = `rgba(239, 68, 68, ${p.life * p.opacity})`;
          ctx.shadowColor = `rgba(239, 68, 68, ${p.life * 0.5})`;
          ctx.shadowBlur = 6;
          ctx.fillText(p.char, p.x, p.y);
          ctx.shadowBlur = 0;
        }
      });

      particles.current = particles.current.filter((p) => p.life > 0);
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-10 pointer-events-auto"
      style={{ width: "100%", height: "100%" }}
    />
  );
}