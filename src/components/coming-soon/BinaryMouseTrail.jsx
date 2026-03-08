import React, { useEffect, useRef } from "react";

const CODE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789{}[]();:=></#.*$!@%^&|~`+-_?,\"'\\";
const CODE_SNIPPETS = [
  "function deploy(){",
  "const app = new Base()",
  "import { render }",
  "export default class",
  "async fetchData()",
  "return response.json()",
  "if(status === 200){",
  "console.log(data)",
  "npm install react",
  "git push origin main",
  "docker build -t app",
  "kubectl apply -f",
  "const [state, set]",
  "useEffect(() => {",
  "onClick={handle}",
  "className=\"flex\"",
  "border-radius: 8px",
  "padding: 0 16px",
  "position: absolute",
  "z-index: 100",
  "const router = use",
  "try { await res }",
  "catch(err) { log }",
  "module.exports = {",
  "SELECT * FROM users",
  "INSERT INTO tasks",
  "CREATE TABLE items",
  "*.K6P0$(C1&{",
  "B29X7f[L]",
  "#*SM9P_.BQ94",
  "C0?1<.c66$>",
  "1RA6%}{<<",
  "U)C4!{#DV4.",
  "$5:AM(B{",
  "0xFA3E::deploy",
  ">>INIT_SEQUENCE",
  "&&STATUS::ACTIVE",
];

export default function BinaryMouseTrail() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const columns = useRef([]);
  const mouseParticles = useRef([]);
  const mouse = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w, h;

    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * window.devicePixelRatio;
      canvas.height = h * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
      initColumns();
    };

    const initColumns = () => {
      const colWidth = 120;
      const numCols = Math.ceil(w / colWidth) + 1;
      columns.current = [];
      for (let i = 0; i < numCols; i++) {
        const numLines = 3 + Math.floor(Math.random() * 5);
        const lines = [];
        for (let j = 0; j < numLines; j++) {
          lines.push({
            text: CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)],
            x: i * colWidth + (Math.random() - 0.5) * 40,
            y: Math.random() * h,
            speed: 0.15 + Math.random() * 0.35,
            opacity: 0.04 + Math.random() * 0.1,
            size: 9 + Math.random() * 4,
          });
        }
        columns.current.push(...lines);
      }
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current.x = e.clientX - rect.left;
      mouse.current.y = e.clientY - rect.top;
      for (let i = 0; i < 2; i++) {
        mouseParticles.current.push({
          x: mouse.current.x + (Math.random() - 0.5) * 24,
          y: mouse.current.y + (Math.random() - 0.5) * 8,
          char: CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)],
          opacity: 0.5 + Math.random() * 0.4,
          vy: 0.8 + Math.random() * 2,
          vx: (Math.random() - 0.5) * 0.6,
          size: 10 + Math.random() * 6,
          life: 1,
          decay: 0.01 + Math.random() * 0.015,
        });
      }
      if (mouseParticles.current.length > 120) {
        mouseParticles.current = mouseParticles.current.slice(-120);
      }
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      ctx.clearRect(0, 0, w, h);

      // Draw ambient code lines
      ctx.font = '11px "Courier New", monospace';
      columns.current.forEach((line) => {
        line.y += line.speed;
        if (line.y > h + 20) {
          line.y = -20;
          line.text = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)];
        }
        ctx.fillStyle = `rgba(239, 68, 68, ${line.opacity})`;
        ctx.font = `${line.size}px "Courier New", monospace`;
        ctx.fillText(line.text, line.x, line.y);
      });

      // Draw mouse particles
      mouseParticles.current.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;
        p.life -= p.decay;
        if (p.life > 0) {
          ctx.font = `${p.size}px "Courier New", monospace`;
          ctx.fillStyle = `rgba(239, 68, 68, ${p.life * p.opacity})`;
          ctx.shadowColor = `rgba(239, 68, 68, ${p.life * 0.4})`;
          ctx.shadowBlur = 4;
          ctx.fillText(p.char, p.x, p.y);
          ctx.shadowBlur = 0;
        }
      });
      mouseParticles.current = mouseParticles.current.filter((p) => p.life > 0);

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