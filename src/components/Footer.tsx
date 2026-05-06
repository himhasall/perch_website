import { InstagramIcon, FacebookIcon, Ornament } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative bg-deep-navy py-16 md:py-20 overflow-hidden">
      {/* Top hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/30 to-transparent" />

      <div className="relative mx-auto max-w-[1200px] px-6 md:px-8 text-center">
        {/* Wordmark with italic ampersand */}
        <div className="flex items-baseline justify-center gap-3 mb-3">
          <span className="font-serif text-[28px] md:text-[34px] tracking-[0.04em] text-warm-cream">
            PERCH
          </span>
          <span className="italic-accent text-brass-light text-[20px]">&amp;</span>
        </div>

        <p className="italic-accent text-[17px] text-brass-light mb-6">
          Wine &amp; Coffee Bar
        </p>

        {/* Ornament rule */}
        <div className="rule-ornament mb-7 text-brass-light/70">
          <Ornament className="text-brass-light/70" />
        </div>

        <p className="font-sans text-[12px] uppercase tracking-[2.5px] text-warm-cream/60 mb-7">
          Delhi · Mumbai · Six Locations
        </p>

        {/* Social */}
        <div className="flex items-center justify-center gap-3 mb-9">
          <a
            href="https://instagram.com/perchindelhi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perch on Instagram"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-warm-cream/15 text-warm-cream/70 hover:text-warm-cream hover:border-warm-cream/40 transition-all duration-200"
          >
            <InstagramIcon width={18} height={18} />
          </a>
          <a
            href="https://facebook.com/perchindelhi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perch on Facebook"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-warm-cream/15 text-warm-cream/70 hover:text-warm-cream hover:border-warm-cream/40 transition-all duration-200"
          >
            <FacebookIcon width={18} height={18} />
          </a>
        </div>

        {/* Hairline */}
        <div className="h-px w-16 bg-warm-cream/15 mx-auto mb-6" />

        <p className="font-sans text-[12px] text-warm-cream/40 tracking-wide">
          © 2026 Perch Wine &amp; Coffee Bar · All rights reserved
        </p>
      </div>
    </footer>
  );
}
