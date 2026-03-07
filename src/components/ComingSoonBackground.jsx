import React, { useEffect, useRef } from "react";

export default function ComingSoonBackground({ style, className }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
      canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
      ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const rand = (a, b) => Math.random() * (b - a) + a;

    // --- Rain columns (matrix-style falling binary/hex data) ---
    const COL_WIDTH = 18;
    let columns = [];
    
    function initColumns() {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      const count = Math.ceil(W / COL_WIDTH);
      columns = Array.from({ length: count }, (_, i) => ({
        x: i * COL_WIDTH + rand(-2, 2),
        chars: Array.from({ length: Math.ceil(H / 16) + 10 }, () => ({
          char: getDataChar(),
          opacity: 0,
          isRed: Math.random() < 0.35,
          isBright: Math.random() < 0.08,
        })),
        speed: rand(0.3, 1.2),
        offset: rand(0, 200),
        density: rand(0.15, 0.55), // how many chars are visible
      }));
    }

    function getDataChar() {
      const r = Math.random();
      if (r < 0.4) return Math.random() > 0.5 ? "1" : "0";
      if (r < 0.55) return String.fromCharCode(0x30 + Math.floor(Math.random() * 10));
      if (r < 0.7) return String.fromCharCode(0x41 + Math.floor(Math.random() * 6)); // A-F hex
      if (r < 0.8) return ["<", ">", "/", "=", "{", "}", ";", ":", ".", ","][Math.floor(Math.random() * 10)];
      return String.fromCharCode(0x30A0 + Math.floor(Math.random() * 96)); // katakana-like
    }

    initColumns();

    // --- Scattered data fragments (larger floating text pieces) ---
    const FRAG_COUNT = 45;
    const fragments = Array.from({ length: FRAG_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      text: getFragText(),
      size: rand(8, 13),
      opacity: rand(0.15, 0.45),
      speed: rand(0.08, 0.35),
      isRed: Math.random() < 0.4,
    }));

    function getFragText() {
      const opts = ["0x4F", "DATA", "NULL", "0xFF", ">>", "SYS", "ERR", "10", "01", "::"];
      return opts[Math.floor(Math.random() * opts.length)];
    }

    // --- Small floating particles (dots) ---
    const PARTICLE_COUNT = 120;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: rand(0.4, 1.6),
      speed: rand(0.05, 0.25),
      opacity: rand(0.15, 0.5),
      isRed: Math.random() < 0.3,
    }));

    // --- Hooded figure silhouette (drawn procedurally) ---
    function drawHoodedFigure(W, H, t) {
      const cx = W / 2;
      const figBottom = H;
      const figTop = H * 0.12;
      const figW = W * 0.38;

      ctx.save();

      // Dark body mass
      ctx.beginPath();
      // Hood peak
      ctx.moveTo(cx, figTop);
      // Hood left curve
      ctx.bezierCurveTo(
        cx - figW * 0.25, figTop + H * 0.08,
        cx - figW * 0.4, figTop + H * 0.18,
        cx - figW * 0.42, figTop + H * 0.28
      );
      // Left shoulder
      ctx.bezierCurveTo(
        cx - figW * 0.55, figTop + H * 0.4,
        cx - figW * 0.65, figTop + H * 0.55,
        cx - figW * 0.7, figBottom
      );
      // Bottom
      ctx.lineTo(cx + figW * 0.7, figBottom);
      // Right shoulder
      ctx.bezierCurveTo(
        cx + figW * 0.65, figTop + H * 0.55,
        cx + figW * 0.55, figTop + H * 0.4,
        cx + figW * 0.42, figTop + H * 0.28
      );
      // Hood right curve
      ctx.bezierCurveTo(
        cx + figW * 0.4, figTop + H * 0.18,
        cx + figW * 0.25, figTop + H * 0.08,
        cx, figTop
      );
      ctx.closePath();

      // Dark fill with slight visibility
      const figGrad = ctx.createLinearGradient(cx, figTop, cx, figBottom);
      figGrad.addColorStop(0, "rgba(12,14,24,0.88)");
      figGrad.addColorStop(0.3, "rgba(8,10,18,0.92)");
      figGrad.addColorStop(0.7, "rgba(5,7,14,0.95)");
      figGrad.addColorStop(1, "rgba(3,4,10,0.97)");
      ctx.fillStyle = figGrad;
      ctx.fill();

      // Visible edge highlight with red tint
      ctx.strokeStyle = "rgba(140,50,50,0.3)";
      ctx.lineWidth = 2;
      ctx.stroke();
      
      // Second softer edge glow
      ctx.strokeStyle = "rgba(100,30,30,0.15)";
      ctx.lineWidth = 5;
      ctx.stroke();

      // Hood interior darkness
      ctx.beginPath();
      ctx.ellipse(cx, figTop + H * 0.2, figW * 0.18, H * 0.08, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,0,0,0.95)";
      ctx.fill();

      ctx.restore();

      // Pixelated/glitch edge particles along silhouette
      const edgeCount = 80;
      for (let i = 0; i < edgeCount; i++) {
        const progress = i / edgeCount;
        const angle = progress * Math.PI;
        const edgeX = cx + Math.cos(angle) * figW * (0.42 + progress * 0.28) * (Math.random() > 0.5 ? 1 : -1);
        const edgeY = figTop + progress * (figBottom - figTop) * 0.7;
        const jitter = rand(-8, 8);

        if (Math.random() < 0.6) {
          const isRed = Math.random() < 0.5;
          ctx.fillStyle = isRed
            ? `rgba(${Math.floor(rand(170, 240))},35,35,${rand(0.25, 0.65)})`
            : `rgba(70,80,120,${rand(0.15, 0.45)})`;
          ctx.fillRect(edgeX + jitter, edgeY + rand(-4, 4), rand(1, 5), rand(1, 4));
        }

        // Tiny data chars at edges
        if (Math.random() < 0.35) {
          const c = Math.random() > 0.5 ? "0" : "1";
          ctx.font = `${Math.floor(rand(7, 11))}px monospace`;
          ctx.fillStyle = `rgba(${Math.random() < 0.4 ? "180,50,50" : "80,90,120"},${rand(0.15, 0.45)})`;
          ctx.fillText(c, edgeX + jitter, edgeY + rand(-6, 6));
        }
      }
    }

    let frameTime = 0;

    function draw(timestamp) {
      const dt = frameTime ? (timestamp - frameTime) / 16.67 : 1;
      frameTime = timestamp;
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      const t = timestamp / 1000;

      // --- Background ---
      ctx.fillStyle = "#060810";
      ctx.fillRect(0, 0, W, H);

      // --- Strong red glow behind figure ---
      const glowX = W / 2;
      const glowY = H * 0.38;
      const glow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, W * 0.55);
      glow.addColorStop(0, "rgba(160,25,25,0.45)");
      glow.addColorStop(0.2, "rgba(130,20,20,0.3)");
      glow.addColorStop(0.45, "rgba(80,15,15,0.18)");
      glow.addColorStop(0.7, "rgba(40,10,15,0.08)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Secondary warm glow lower/wider
      const glow2 = ctx.createRadialGradient(glowX, H * 0.5, 0, glowX, H * 0.5, W * 0.5);
      glow2.addColorStop(0, "rgba(120,20,15,0.2)");
      glow2.addColorStop(0.5, "rgba(60,10,10,0.1)");
      glow2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, W, H);

      // --- Rain columns ---
      ctx.save();
      columns.forEach(col => {
        col.offset += col.speed * dt;
        const charH = 16;
        col.chars.forEach((ch, idx) => {
          const rawY = (idx * charH + col.offset * charH) % (H + charH * 10) - charH * 5;
          if (rawY < -charH || rawY > H + charH) return;

          // Only render based on density
          const hash = (idx * 7 + Math.floor(col.x)) % 100;
          if (hash > col.density * 100) return;

          // Occasional char change
          if (Math.random() < 0.003) ch.char = getDataChar();

          let alpha;
          if (ch.isBright) {
            alpha = 0.7 + Math.sin(t * 2 + idx) * 0.25;
          } else {
            alpha = rand(0.12, 0.45);
          }

          // Fade near figure center (but keep more visible)
          const distFromCenter = Math.abs(col.x - W / 2) / (W / 2);
          if (distFromCenter < 0.2 && rawY > H * 0.2 && rawY < H * 0.8) {
            alpha *= 0.3 + distFromCenter * 3.5;
          }

          if (ch.isRed) {
            const r = ch.isBright ? 255 : Math.floor(rand(160, 220));
            ctx.fillStyle = `rgba(${r},${Math.floor(rand(30, 70))},${Math.floor(rand(35, 70))},${alpha})`;
          } else {
            const v = Math.floor(rand(80, 140));
            ctx.fillStyle = `rgba(${v},${v + 10},${v + 30},${alpha * 0.8})`;
          }

          ctx.font = `${ch.isBright ? 13 : 11}px monospace`;
          ctx.fillText(ch.char, col.x, rawY);
        });
      });
      ctx.restore();

      // --- Scattered fragments ---
      fragments.forEach(f => {
        f.y += f.speed * dt * 0.002;
        if (f.y > 1.05) { f.y = -0.05; f.x = Math.random(); f.text = getFragText(); }
        const fx = f.x * W;
        const fy = f.y * H;
        ctx.font = `${f.size}px monospace`;
        ctx.fillStyle = f.isRed
          ? `rgba(180,45,45,${f.opacity})`
          : `rgba(80,85,110,${f.opacity})`;
        ctx.fillText(f.text, fx, fy);
      });

      // --- Floating particles ---
      particles.forEach(p => {
        p.y -= p.speed * dt * 0.001;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        ctx.fillStyle = p.isRed
          ? `rgba(200,50,50,${p.opacity})`
          : `rgba(100,110,140,${p.opacity})`;
        ctx.fillRect(p.x * W, p.y * H, p.size, p.size);
      });

      // --- Hooded figure (procedural silhouette) ---
      drawHoodedFigure(W, H, t);

      // --- Subtle scanlines ---
      for (let sy = 0; sy < H; sy += 3) {
        ctx.fillStyle = `rgba(0,0,0,0.06)`;
        ctx.fillRect(0, sy, W, 1);
      }

      // --- Occasional horizontal glitch streaks ---
      if (Math.random() < 0.06) {
        const gy = rand(0, H);
        ctx.fillStyle = `rgba(180,30,30,${rand(0.03, 0.1)})`;
        ctx.fillRect(0, gy, W, rand(1, 3));
      }

      // --- Vignette ---
      const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.85);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.55)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: "block", width: "100%", height: "100%", ...style }}
    />
  );
}