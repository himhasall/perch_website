"use client";

import { Ornament } from "./Icons";

export default function Hero() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden grain-overlay"
    >
      {/* Atmospheric base — layered warm-to-cool gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 80% 110%, #C67B5C 0%, transparent 55%)," +
            "radial-gradient(90% 70% at 15% 0%, #2C4A6E 0%, transparent 50%)," +
            "linear-gradient(160deg, #131E36 0%, #1B2A4A 35%, #2A2236 60%, #4A2A24 100%)",
        }}
      />

      {/* Soft warm light — animated breathing */}
      <div
        className="absolute inset-0 animate-shimmer pointer-events-none"
        style={{
          background:
            "radial-gradient(40% 30% at 50% 55%, rgba(212,186,138,0.18) 0%, transparent 70%)",
        }}
      />

      {/* Bottom dark gradient for legibility */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 50%, transparent 55%, rgba(0,0,0,0.45) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-[860px]">
        {/* Eyebrow */}
        <div
          className="flex items-center justify-center gap-3 mb-7 md:mb-9 opacity-0 animate-fade-in"
          style={{ animationFillMode: "forwards" }}
        >
          <span className="h-px w-10 bg-brass-light/70" />
          <span className="text-[10.5px] tracking-[3.5px] uppercase text-brass-light font-medium">
            Est. Delhi · 2015
          </span>
          <span className="h-px w-10 bg-brass-light/70" />
        </div>

        {/* Wordmark */}
        <h1
          className="font-serif text-[44px] md:text-[88px] leading-[1] text-white tracking-[0.02em] mb-3 opacity-0 animate-fade-in"
          style={{ animationDelay: "120ms", animationFillMode: "forwards" }}
        >
          Perch
        </h1>

        {/* Italic accent */}
        <p
          className="italic-accent text-[18px] md:text-[26px] text-warm-cream/90 mb-2 opacity-0 animate-fade-in"
          style={{ animationDelay: "240ms", animationFillMode: "forwards" }}
        >
          Wine <span className="text-brass-light">&amp;</span> Coffee Bar
        </p>

        {/* Tagline */}
        <p
          className="font-sans text-[12.5px] md:text-[13.5px] text-warm-cream/70 uppercase tracking-[3.5px] mt-6 mb-12 opacity-0 animate-fade-in"
          style={{ animationDelay: "360ms", animationFillMode: "forwards" }}
        >
          Specialty Coffee · Curated Wines · Simple Food
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 opacity-0 animate-fade-in"
          style={{ animationDelay: "480ms", animationFillMode: "forwards" }}
        >
          <a
            href="#reserve"
            onClick={(e) => handleClick(e, "#reserve")}
            className="font-sans text-[12.5px] font-medium uppercase tracking-[1.5px] bg-terracotta text-white px-9 py-3.5 rounded-[2px] transition-all duration-200 hover:bg-terracotta-dark hover:shadow-[0_8px_24px_-8px_rgba(198,123,92,0.6)] min-w-[200px]"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            onClick={(e) => handleClick(e, "#menu")}
            className="font-sans text-[12.5px] font-medium uppercase tracking-[1.5px] border border-warm-cream/60 text-warm-cream px-9 py-3.5 rounded-[2px] transition-all duration-200 hover:bg-warm-cream hover:text-charcoal min-w-[200px]"
          >
            View the Menu
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0 animate-fade-in flex flex-col items-center gap-2"
        style={{ animationDelay: "720ms", animationFillMode: "forwards" }}
      >
        <span className="text-[9.5px] tracking-[3px] uppercase text-warm-cream/55">
          Scroll
        </span>
        <div className="animate-bounce-subtle">
          <svg
            width="14"
            height="22"
            viewBox="0 0 14 22"
            fill="none"
            stroke="rgba(245,240,232,0.55)"
            strokeWidth="1"
          >
            <rect x="0.5" y="0.5" width="13" height="21" rx="6.5" />
            <line x1="7" y1="6" x2="7" y2="10">
              <animate
                attributeName="y2"
                values="10;14;10"
                dur="2s"
                repeatCount="indefinite"
              />
            </line>
          </svg>
        </div>
      </div>

      {/* Corner ornaments — wine-label corners */}
      <div className="absolute top-8 left-8 hidden md:flex items-center gap-2 text-brass-light/60 z-10">
        <Ornament />
        <span className="text-[10px] tracking-[2.5px] uppercase">Delhi · Mumbai</span>
      </div>
      <div className="absolute top-8 right-8 hidden md:flex items-center gap-2 text-brass-light/60 z-10">
        <span className="text-[10px] tracking-[2.5px] uppercase">Vol. III</span>
        <Ornament />
      </div>
    </section>
  );
}
