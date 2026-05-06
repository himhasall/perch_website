"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Locations", href: "#locations" },
  { label: "Reserve", href: "#reserve" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-warm-cream/92 backdrop-blur-md border-b border-brass/20 shadow-[0_1px_24px_-8px_rgba(27,42,74,0.18)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 flex items-center justify-between h-[60px] lg:h-[80px]">
          {/* Wordmark — with italic ampersand mark */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-baseline gap-2"
          >
            <span
              className={`font-serif text-[22px] lg:text-[26px] tracking-[0.04em] transition-colors duration-300 ${
                scrolled ? "text-charcoal" : "text-white"
              }`}
            >
              PERCH
            </span>
            <span
              className={`hidden sm:inline italic-accent text-[14px] transition-colors duration-300 ${
                scrolled ? "text-brass" : "text-brass-light"
              }`}
            >
              &amp;
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`group relative font-sans text-[12px] font-medium uppercase tracking-[2px] transition-colors duration-200 ${
                  scrolled ? "text-charcoal hover:text-perch-blue" : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-px w-0 group-hover:w-full transition-all duration-300 ${
                    scrolled ? "bg-brass" : "bg-brass-light"
                  }`}
                />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#reserve"
            onClick={(e) => handleNavClick(e, "#reserve")}
            className={`hidden lg:inline-flex items-center gap-2 font-sans text-[12px] font-medium uppercase tracking-[1.5px] px-6 py-2.5 rounded-[2px] transition-all duration-200 ${
              scrolled
                ? "bg-perch-blue text-white hover:bg-deep-navy"
                : "border border-warm-cream/70 text-warm-cream hover:bg-warm-cream hover:text-charcoal"
            }`}
          >
            Reserve
          </a>

          {/* Hamburger */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] transition-colors`}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span
              className={`block w-5 h-px transition-all duration-300 ${
                mobileOpen
                  ? "rotate-45 translate-y-[6px] bg-charcoal"
                  : scrolled
                  ? "bg-charcoal"
                  : "bg-white"
              }`}
            />
            <span
              className={`block w-5 h-px transition-all duration-300 ${
                mobileOpen
                  ? "opacity-0"
                  : scrolled
                  ? "bg-charcoal"
                  : "bg-white"
              }`}
            />
            <span
              className={`block w-5 h-px transition-all duration-300 ${
                mobileOpen
                  ? "-rotate-45 -translate-y-[6px] bg-charcoal"
                  : scrolled
                  ? "bg-charcoal"
                  : "bg-white"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        id="mobile-menu-overlay"
        className={`fixed inset-0 z-40 bg-warm-cream transition-all duration-300 flex flex-col items-center justify-center lg:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-7">
          <span className="italic-accent text-brass text-[20px]">&amp;</span>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-serif text-[28px] text-charcoal transition-colors hover:text-terracotta"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reserve"
            onClick={(e) => handleNavClick(e, "#reserve")}
            className="mt-6 font-sans text-[12.5px] font-medium uppercase tracking-[1.5px] bg-terracotta text-white px-9 py-3.5 rounded-[2px] transition-colors duration-200 hover:bg-terracotta-dark"
          >
            Reserve a Table
          </a>
        </div>
      </div>

      {/* Mobile sticky bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden p-3 bg-warm-cream/95 backdrop-blur-md border-t border-brass/20">
        <a
          href="#reserve"
          onClick={(e) => handleNavClick(e, "#reserve")}
          className="block w-full text-center font-sans text-[12.5px] font-medium uppercase tracking-[1.5px] bg-terracotta text-white py-3.5 rounded-[2px] transition-colors duration-200 hover:bg-terracotta-dark"
        >
          Reserve a Table
        </a>
      </div>
    </>
  );
}
