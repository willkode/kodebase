import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HERO_IMAGE =
"https://media.base44.com/images/public/6929fb00a7a87c74088419c3/04d28d6c8_Gemini_Generated_Image_cy4o04cy4o04cy4o.png";

const SLIDES = [
  {
    id: 'welcome',
    eyebrow: 'Welcome to',
    eyebrowColor: 'text-cyan-400',
    titleLines: [
      { text: 'Kode', className: 'text-white' },
      { text: 'Base', className: 'text-red-500' },
    ],
    body: "I'm Will Kode, founder of KodeBase. With 30+ years in full-stack development and 16+ years in high-level marketing, I build digital experiences that attract the right audience, convert more customers, and support scale.",
    primary: { label: 'VIEW SERVICES', to: '/services' },
    secondary: { label: 'ABOUT ME', to: '/About' },
    blurA: 'bg-pink-500/30',
    blurB: 'bg-blue-500/25',
    foregroundImage: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/4598a0db3_1will-kode1.png',
    foregroundAlt: 'Will Kode',
  },
  {
    id: 'er-service',
    eyebrow: 'Emergency Service',
    eyebrowColor: 'text-orange-400',
    titleLines: [
      { text: 'App', className: 'text-white' },
      { text: 'ER Service', className: 'text-orange-500' },
    ],
    body: "Your app is broken, leaking errors, or down — and you need it fixed now. I jump in fast, diagnose the issue, and stabilize your app so you can get back to running your business.",
    primary: { label: 'GET HELP NOW', to: '/services/er-service' },
    secondary: { label: 'LEARN MORE', to: '/services' },
    blurA: 'bg-orange-500/30',
    blurB: 'bg-red-500/25',
    foregroundImage: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0bedce921_generated_image.png',
    foregroundAlt: 'Emergency wrench',
  },
  {
    id: 'security-audit',
    eyebrow: 'Lock It Down',
    eyebrowColor: 'text-emerald-400',
    titleLines: [
      { text: 'Security', className: 'text-white' },
      { text: 'Audit + Fix', className: 'text-emerald-500' },
    ],
    body: "A full security review of your app's entities, RLS, access rules, and backend logic — followed by a real fix pass. Stop guessing whether your data is exposed.",
    primary: { label: 'AUDIT MY APP', to: '/services/security-audit' },
    secondary: { label: 'VIEW SERVICES', to: '/services' },
    blurA: 'bg-emerald-500/25',
    blurB: 'bg-cyan-500/25',
    foregroundImage: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/37185f891_generated_image.png',
    foregroundAlt: 'Security shield',
  },
  {
    id: 'kodecare',
    eyebrow: 'Ongoing Support',
    eyebrowColor: 'text-purple-400',
    titleLines: [
      { text: 'Kode', className: 'text-white' },
      { text: 'Care', className: 'text-purple-500' },
    ],
    body: "Monthly retainer support for your live app — bug fixes, small features, performance tuning, and a developer in your corner. Keep your app healthy without hiring a full team.",
    primary: { label: 'GET KODECARE', to: '/services/kodecare' },
    secondary: { label: 'VIEW SERVICES', to: '/services' },
    blurA: 'bg-purple-500/30',
    blurB: 'bg-pink-500/25',
    foregroundImage: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/91e99e6a6_generated_image.png',
    foregroundAlt: 'KodeCare heart',
  },
];

const AUTOPLAY_MS = 7000;

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i) => {
    setIndex(((i % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);
  const next = useCallback(() => goTo(index + 1), [index, goTo]);
  const prev = useCallback(() => goTo(index - 1), [index, goTo]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      className="relative overflow-hidden bg-[#070b16] min-h-[680px] lg:min-h-[760px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="KodeBase hero slider"
    >
      {/* Background image — same on all slides. Hidden on mobile. */}
      <div
        className="hidden md:block absolute inset-0 bg-no-repeat bg-right"
        style={{ backgroundImage: `url(${HERO_IMAGE})`, backgroundSize: 'auto 100%' }}
        aria-hidden="true" />

      {/* Slides */}
      {SLIDES.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-hidden={i !== index}
          role="group"
          aria-roledescription="slide"
          aria-label={`Slide ${i + 1} of ${SLIDES.length}`}
        >
          {/* Per-slide foreground image (right side) */}
          {slide.foregroundImage && (
            <img
              src={slide.foregroundImage}
              alt={slide.foregroundAlt || ''}
              className="hidden md:block absolute right-0 bottom-0 h-full w-auto object-contain object-right-bottom pointer-events-none select-none z-[5]"
              aria-hidden="true"
            />
          )}

          {/* Content */}
          <div className="relative z-10 container mx-auto px-6 h-full">
            <div className="max-w-2xl pt-16 pb-20 lg:pt-24 lg:pb-28">
              <p className={`${slide.eyebrowColor} text-xs sm:text-sm font-bold uppercase tracking-[0.25em] mb-5`}>
                {slide.eyebrow}
              </p>
              <h1 className="font-heading font-black leading-[0.9] tracking-tight mb-6 text-6xl sm:text-7xl lg:text-8xl">
                {slide.titleLines.map((line, idx) => (
                  <span key={idx} className={`block ${line.className}`}>{line.text}</span>
                ))}
              </h1>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                {slide.body}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={slide.primary.to}
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-sm px-7 py-4 rounded-md shadow-lg shadow-red-600/30 transition-colors">
                  {slide.primary.label}
                </Link>
                <Link
                  to={slide.secondary.to}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold uppercase tracking-wider text-sm px-7 py-4 rounded-md transition-colors">
                  {slide.secondary.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/60 border border-white/15 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/60 border border-white/15 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-red-500' : 'w-2 bg-white/40 hover:bg-white/60'}`}
          />
        ))}
      </div>
    </section>);

}