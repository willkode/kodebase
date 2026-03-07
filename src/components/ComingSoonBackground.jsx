import React, { useEffect, useRef } from "react";

const BG_IMAGE_URL = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/a9e2f3b9d_unnamed1.jpg";

export default function ComingSoonBackground({ style, className }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Load background image
    const bgImg = new Image();
    bgImg.crossOrigin = "anonymous";
    bgImg.src = BG_IMAGE_URL;
    let bgLoaded = false;
    bgImg.onload = () => { bgLoaded = true; };

    const resize = () => {
      canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
      canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
      ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const rand = (a, b) => Math.random() * (b - a) + a;

    // --- Rain columns ---
    const COL_WIDTH = 20;
    let columns = [];

    function initColumns() {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      const count = Math.ceil(W / COL_WIDTH);
      columns = Array.from({ length: count }, (_, i) => ({
        x: i * COL_WIDTH + rand(-2, 2),
        chars: Array.from({ length: Math.ceil(H / 16) + 10 }, () => ({
          char: getDataChar(),
          isRed: Math.random() < 0.4,
          isBright: Math.random() < 0.06,
        })),
        speed: rand(0.3, 1.1),
        offset: rand(0, 200),
        density: rand(0.1, 0.4),
      }));
    }

    function getDataChar() {
      const r = Math.random();
      if (r < 0.4) return Math.random() > 0.5 ? "1" : "0";
      if (r < 0.55) return String.fromCharCode(0x30 + Math.floor(Math.random() * 10));
      if (r < 0.7) return String.fromCharCode(0x41 + Math.floor(Math.random() * 6));
      if (r < 0.8) return ["<", ">", "/", "=", "{", "}", ";", ":", ".", ","][Math.floor(Math.random() * 10)];
      return String.fromCharCode(0x30A0 + Math.floor(Math.random() * 96));
    }

    initColumns();

    // --- Scattered data fragments ---
    const FRAG_COUNT = 35;
    const fragments = Array.from({ length: FRAG_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      text: getFragText(),
      size: rand(8, 12),
      opacity: rand(0.08, 0.3),
      speed: rand(0.08, 0.3),
      isRed: Math.random() < 0.4,
    }));

    function getFragText() {
      const opts = ["0x4F", "DATA", "NULL", "0xFF", ">>", "SYS", "ERR", "10", "01", "::"];
      return opts[Math.floor(Math.random() * opts.length)];
    }

    // --- Floating particles ---
    const PARTICLE_COUNT = 80;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: rand(0.3, 1.4),
      speed: rand(0.05, 0.2),
      opacity: rand(0.1, 0.4),
      isRed: Math.random() < 0.35,
    }));

    let frameTime = 0;

    function draw(timestamp) {
      const dt = frameTime ? (timestamp - frameTime) / 16.67 : 1;
      frameTime = timestamp;
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      const t = timestamp / 1000;

      // --- Draw background image (cover-fit) ---
      if (bgLoaded) {
        const imgW = bgImg.naturalWidth;
        const imgH = bgImg.naturalHeight;
        const scale = Math.max(W / imgW, H / imgH);
        const dw = imgW * scale;
        const dh = imgH * scale;
        const dx = (W - dw) / 2;
        const dy = (H - dh) / 2;
        ctx.drawImage(bgImg, dx, dy, dw, dh);
      } else {
        ctx.fillStyle = "#060810";
        ctx.fillRect(0, 0, W, H);
      }

      // --- Slight dark overlay to blend animations ---
      ctx.fillStyle = "rgba(6,8,16,0.25)";
      ctx.fillRect(0, 0, W, H);

      // --- Rain columns (subtle, blending with image) ---
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      columns.forEach(col => {
        col.offset += col.speed * dt;
        const charH = 16;
        col.chars.forEach((ch, idx) => {
          const rawY = (idx * charH + col.offset * charH) % (H + charH * 10) - charH * 5;
          if (rawY < -charH || rawY > H + charH) return;

          const hash = (idx * 7 + Math.floor(col.x)) % 100;
          if (hash > col.density * 100) return;

          if (Math.random() < 0.003) ch.char = getDataChar();

          let alpha;
          if (ch.isBright) {
            alpha = 0.5 + Math.sin(t * 2 + idx) * 0.2;
          } else {
            alpha = rand(0.06, 0.22);
          }

          // Fade near center (figure area)
          const distFromCenter = Math.abs(col.x - W / 2) / (W / 2);
          if (distFromCenter < 0.25 && rawY > H * 0.15 && rawY < H * 0.85) {
            alpha *= 0.2 + distFromCenter * 3;
          }

          if (ch.isRed) {
            const r = ch.isBright ? 255 : Math.floor(rand(150, 210));
            ctx.fillStyle = `rgba(${r},${Math.floor(rand(25, 55))},${Math.floor(rand(30, 55))},${alpha})`;
          } else {
            const v = Math.floor(rand(70, 130));
            ctx.fillStyle = `rgba(${v},${v + 10},${v + 25},${alpha * 0.6})`;
          }

          ctx.font = `${ch.isBright ? 12 : 10}px monospace`;
          ctx.fillText(ch.char, col.x, rawY);
        });
      });
      ctx.restore();

      // --- Scattered fragments ---
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      fragments.forEach(f => {
        f.y += f.speed * dt * 0.002;
        if (f.y > 1.05) { f.y = -0.05; f.x = Math.random(); f.text = getFragText(); }
        ctx.font = `${f.size}px monospace`;
        ctx.fillStyle = f.isRed
          ? `rgba(170,40,40,${f.opacity})`
          : `rgba(70,75,100,${f.opacity})`;
        ctx.fillText(f.text, f.x * W, f.y * H);
      });
      ctx.restore();

      // --- Floating particles ---
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      particles.forEach(p => {
        p.y -= p.speed * dt * 0.001;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        ctx.fillStyle = p.isRed
          ? `rgba(190,45,45,${p.opacity})`
          : `rgba(90,100,130,${p.opacity})`;
        ctx.fillRect(p.x * W, p.y * H, p.size, p.size);
      });
      ctx.restore();

      // --- Scanlines ---
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      for (let sy = 0; sy < H; sy += 3) {
        ctx.fillStyle = "rgba(0,0,0,0.07)";
        ctx.fillRect(0, sy, W, 1);
      }
      ctx.restore();

      // --- Occasional horizontal glitch streaks ---
      if (Math.random() < 0.07) {
        const gy = rand(0, H);
        const gw = rand(W * 0.3, W);
        const gx = rand(0, W - gw);
        ctx.fillStyle = `rgba(180,30,30,${rand(0.04, 0.12)})`;
        ctx.fillRect(gx, gy, gw, rand(1, 4));
      }

      // --- Occasional image-shift glitch (horizontal slice displacement) ---
      if (bgLoaded && Math.random() < 0.03) {
        const sliceY = Math.floor(rand(0, H));
        const sliceH = Math.floor(rand(3, 20));
        const shift = Math.floor(rand(-15, 15));
        const imgData = ctx.getImageData(0, sliceY, W, sliceH);
        ctx.putImageData(imgData, shift, sliceY);
      }

      // --- Vignette ---
      const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, W * 0.85);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.5)");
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