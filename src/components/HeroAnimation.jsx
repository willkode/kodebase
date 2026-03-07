import React, { useEffect, useRef } from "react";

// KodeBase diamond logo path points (normalized 0-1, centered)
function drawLogo(ctx, cx, cy, size, alpha, glitchAmt) {
  const s = size;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Outer diamond
  ctx.beginPath();
  ctx.moveTo(cx, cy - s);
  ctx.lineTo(cx + s * 0.75, cy);
  ctx.lineTo(cx, cy + s);
  ctx.lineTo(cx - s * 0.75, cy);
  ctx.closePath();

  const grad = ctx.createLinearGradient(cx - s, cy - s, cx + s, cy + s);
  grad.addColorStop(0, `rgba(220,50,50,${alpha})`);
  grad.addColorStop(0.5, `rgba(255,80,60,${alpha})`);
  grad.addColorStop(1, `rgba(180,30,30,${alpha})`);
  ctx.fillStyle = grad;
  ctx.fill();

  // Inner diamond cutout (hollow center)
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.moveTo(cx, cy - s * 0.42);
  ctx.lineTo(cx + s * 0.32, cy);
  ctx.lineTo(cx, cy + s * 0.42);
  ctx.lineTo(cx - s * 0.32, cy);
  ctx.closePath();
  ctx.fillStyle = "rgba(0,0,0,1)";
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";

  // Inner smaller diamond (the center piece)
  ctx.beginPath();
  ctx.moveTo(cx, cy - s * 0.22);
  ctx.lineTo(cx + s * 0.17, cy);
  ctx.lineTo(cx, cy + s * 0.22);
  ctx.lineTo(cx - s * 0.17, cy);
  ctx.closePath();
  ctx.fillStyle = `rgba(200,40,40,${alpha * 0.9})`;
  ctx.fill();

  // Glow
  ctx.shadowColor = "rgba(255,60,60,0.9)";
  ctx.shadowBlur = 30 + glitchAmt * 10;
  ctx.beginPath();
  ctx.moveTo(cx, cy - s);
  ctx.lineTo(cx + s * 0.75, cy);
  ctx.lineTo(cx, cy + s);
  ctx.lineTo(cx - s * 0.75, cy);
  ctx.closePath();
  ctx.strokeStyle = `rgba(255,100,80,${alpha * 0.6})`;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.restore();
}

export default function HeroAnimation({ style, className }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const startRef = useRef(null);
  const hoodImgRef = useRef(null);
  const logoImgRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Load hooded figure
    const hoodImg = new Image();
    hoodImg.crossOrigin = "anonymous";
    hoodImg.src = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/e57e88908_unnamed-removebg-preview.png";
    hoodImgRef.current = hoodImg;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Particles
    const PARTICLE_COUNT = 180;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 1.8 + 0.3,
      speed: Math.random() * 0.00008 + 0.00002,
      opacity: Math.random() * 0.7 + 0.2,
      color: Math.random() > 0.6 ? "255,80,80" : Math.random() > 0.4 ? "200,200,255" : "200,200,200",
    }));

    // Data fragments (binary bits floating)
    const FRAG_COUNT = 60;
    const frags = Array.from({ length: FRAG_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      char: Math.random() > 0.5 ? "1" : "0",
      speed: Math.random() * 0.00006 + 0.00001,
      opacity: Math.random() * 0.4 + 0.1,
      color: Math.random() > 0.5 ? "220,60,60" : "150,160,200",
      size: Math.floor(Math.random() * 8) + 7,
    }));

    // Glitch blocks for assembly phase
    const glitchBlocks = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random(),
      y: Math.random(),
      w: Math.random() * 0.08 + 0.01,
      h: Math.random() * 0.015 + 0.003,
      opacity: 0,
      speed: Math.random() * 0.002 + 0.001,
    }));

    const rand = (a, b) => Math.random() * (b - a) + a;

    function getPhase(t) {
      // t in seconds
      // INTRO phases (0-5.5s), then IDLE LOOP
      if (t < 0.8) return { phase: 1, progress: t / 0.8 };
      if (t < 1.5) return { phase: 2, progress: (t - 0.8) / 0.7 };
      if (t < 2.4) return { phase: 3, progress: (t - 1.5) / 0.9 };
      if (t < 3.2) return { phase: 4, progress: (t - 2.4) / 0.8 };
      if (t < 5.0) return { phase: 5, progress: (t - 3.2) / 1.8 };
      if (t < 8.0) return { phase: 6, progress: (t - 5.0) / 3.0 };
      // Idle loop: reset to phase 5 feel
      const loopT = ((t - 8.0) % 6.0);
      return { phase: 7, progress: loopT / 6.0, loopT };
    }

    function draw(timestamp) {
      if (!startRef.current) startRef.current = timestamp;
      const t = (timestamp - startRef.current) / 1000;
      const W = canvas.width;
      const H = canvas.height;
      const { phase, progress, loopT } = getPhase(t);

      // --- Background ---
      ctx.fillStyle = "#06080f";
      ctx.fillRect(0, 0, W, H);

      // Center glow (always present, varies by phase)
      const glowAlpha = phase <= 2 ? 0.08 + progress * 0.06 : phase <= 5 ? 0.14 : 0.12;
      const glow = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.55);
      glow.addColorStop(0, `rgba(80,20,20,${glowAlpha})`);
      glow.addColorStop(0.5, `rgba(30,20,60,${glowAlpha * 0.5})`);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // --- Scan lines ---
      const scanAlpha = 0.04 + Math.sin(t * 3) * 0.01;
      for (let sy = 0; sy < H; sy += 4) {
        ctx.fillStyle = `rgba(0,0,0,${scanAlpha})`;
        ctx.fillRect(0, sy, W, 1);
      }

      // Occasional horizontal glitch streaks
      if (phase >= 2 && Math.random() < 0.08) {
        const gy = rand(0.2, 0.8) * H;
        const gw = rand(0.1, 0.5) * W;
        const gx = rand(0, W - gw);
        ctx.fillStyle = `rgba(220,40,40,${rand(0.03, 0.12)})`;
        ctx.fillRect(gx, gy, gw, rand(1, 3));
      }

      // --- Particles ---
      particles.forEach(p => {
        p.y -= p.speed;
        if (p.y < 0) { p.y = 1; p.x = Math.random(); }
        const alpha = p.opacity * (phase === 1 ? progress * 0.5 + 0.3 : 0.8);
        ctx.fillStyle = `rgba(${p.color},${alpha})`;
        ctx.fillRect(p.x * W, p.y * H, p.size, p.size);
      });

      // --- Binary fragments ---
      frags.forEach(f => {
        f.y -= f.speed;
        if (f.y < 0) { f.y = 1.05; f.x = Math.random(); f.char = Math.random() > 0.5 ? "1" : "0"; }
        const alpha = f.opacity * (phase === 1 ? progress * 0.4 : 0.6);
        ctx.fillStyle = `rgba(${f.color},${alpha})`;
        ctx.font = `${f.size}px monospace`;
        ctx.fillText(f.char, f.x * W, f.y * H);
      });

      // --- Hooded figure ---
      if (hoodImgRef.current && hoodImgRef.current.complete && phase >= 2) {
        const figAlpha = Math.min(progress * 1.2, 1) * (phase === 2 ? 0.5 : phase <= 5 ? 0.65 : 0.6);
        const figH = H * 0.95;
        const figW = (hoodImgRef.current.naturalWidth / hoodImgRef.current.naturalHeight) * figH;
        ctx.save();
        ctx.globalAlpha = figAlpha;
        // Slight glitch offset on emergence
        const offsetX = phase === 2 ? rand(-4, 4) * (1 - progress) : 0;
        ctx.drawImage(hoodImgRef.current, (W - figW) / 2 + offsetX, H - figH, figW, figH);
        ctx.restore();
      }

      // --- Glitch blocks (assembly phases 3-4) ---
      if (phase === 3 || phase === 4) {
        const intensity = phase === 3 ? progress : 1 - progress * 0.7;
        for (let i = 0; i < 30; i++) {
          if (Math.random() > 0.4) {
            const bx = (rand(0.25, 0.75)) * W;
            const by = (rand(0.2, 0.8)) * H;
            const bw = rand(5, 60);
            const bh = rand(2, 8);
            ctx.fillStyle = `rgba(${rand(180, 255)},${rand(20, 60)},${rand(30, 70)},${rand(0.3, 0.8) * intensity})`;
            ctx.fillRect(bx, by, bw, bh);
          }
        }
        // Pixel clusters converging to center
        for (let i = 0; i < 20; i++) {
          if (Math.random() > 0.5) {
            const angle = Math.random() * Math.PI * 2;
            const dist = rand(0.05, 0.3) * Math.min(W, H) * (1 - progress * 0.5);
            const bx = W / 2 + Math.cos(angle) * dist;
            const by = H / 2 + Math.sin(angle) * dist;
            ctx.fillStyle = `rgba(255,${rand(30, 80)},${rand(40, 90)},${rand(0.4, 1)})`;
            ctx.fillRect(bx, by, rand(2, 8), rand(2, 6));
          }
        }
      }

      // --- Logo (phase 4+) ---
      if (phase >= 4) {
        const logoSize = Math.min(W, H) * 0.16;
        const cx = W / 2;
        const cy = H * 0.42;
        let logoAlpha, glitchAmt;

        if (phase === 4) {
          logoAlpha = progress;
          glitchAmt = (1 - progress) * 0.8;
        } else if (phase <= 6) {
          logoAlpha = 1;
          glitchAmt = phase === 7 ? 0.05 : 0;
          // Subtle idle glow pulse
          const pulse = (Math.sin(t * 1.5) + 1) / 2;
          ctx.save();
          ctx.globalAlpha = 0.12 + pulse * 0.08;
          const logoGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, logoSize * 2);
          logoGlow.addColorStop(0, "rgba(220,50,50,1)");
          logoGlow.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = logoGlow;
          ctx.fillRect(cx - logoSize * 2, cy - logoSize * 2, logoSize * 4, logoSize * 4);
          ctx.restore();
        } else {
          logoAlpha = 1;
          glitchAmt = 0.05 + Math.sin(loopT * 0.5) * 0.03;
        }

        // Logo glitch jitter
        const jx = glitchAmt > 0.2 ? rand(-4, 4) * glitchAmt : 0;
        const jy = glitchAmt > 0.2 ? rand(-2, 2) * glitchAmt : 0;
        drawLogo(ctx, cx + jx, cy + jy, logoSize, Math.min(logoAlpha, 1), glitchAmt);

        // Occasional chromatic aberration on logo
        if (glitchAmt > 0.1 && Math.random() < 0.3) {
          ctx.save();
          ctx.globalAlpha = 0.2;
          ctx.globalCompositeOperation = "screen";
          drawLogo(ctx, cx + 4, cy, logoSize, 0.4, 0);
          drawLogo(ctx, cx - 4, cy, logoSize, 0.3, 0);
          ctx.restore();
        }
      }

      // --- KodeBase wordmark (phase 6+) ---
      if (phase >= 6) {
        const wAlpha = Math.min(progress * 2, 1);
        const cx = W / 2;
        const cy = H * 0.62;
        const boxW = Math.min(200, W * 0.25);
        const boxH = 36;
        ctx.save();
        ctx.globalAlpha = wAlpha;
        // White pill background
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.beginPath();
        ctx.roundRect(cx - boxW / 2, cy - boxH / 2, boxW, boxH, 8);
        ctx.fill();
        // Dark text
        ctx.fillStyle = "#0a0a0a";
        ctx.font = `bold ${Math.floor(boxH * 0.52)}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("KodeBase", cx, cy);
        ctx.restore();
      }

      // --- Phase 7 idle: extra subtle glitch pulse ---
      if (phase === 7) {
        const idleGlitch = Math.sin(loopT * 0.8) > 0.92;
        if (idleGlitch) {
          for (let i = 0; i < 5; i++) {
            const gy = rand(0.1, 0.9) * H;
            ctx.fillStyle = `rgba(220,40,40,${rand(0.05, 0.15)})`;
            ctx.fillRect(0, gy, W, rand(1, 4));
          }
        }
      }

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