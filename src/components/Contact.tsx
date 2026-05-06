import {
  MailIcon,
  PhoneIcon,
  InstagramIcon,
  FacebookIcon,
  Ornament,
} from "./Icons";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-warm-cream py-24 md:py-32 grain-soft"
    >
      <div className="relative mx-auto max-w-[680px] px-6 md:px-8 text-center">
        {/* Eyebrow */}
        <div className="scroll-reveal rule-ornament mb-6">
          <Ornament className="text-brass" />
          <span className="eyebrow">Stay in Touch</span>
        </div>

        {/* Heading */}
        <h2 className="scroll-reveal font-serif text-[32px] md:text-[40px] leading-[1.15] text-charcoal mb-4 tracking-[-0.01em]">
          Get in <span className="italic-accent text-brass font-light">touch.</span>
        </h2>
        <p className="scroll-reveal italic-accent text-[18px] text-warm-gray mb-12">
          For events, collaborations & press — drop us a line.
        </p>

        {/* Contact rows */}
        <div className="scroll-reveal-stagger flex flex-col gap-3 mb-12">
          <a
            href="mailto:perchindelhi@gmail.com"
            className="scroll-reveal group flex items-center justify-center gap-3 py-4 border-y border-brass/25 transition-colors hover:border-brass/50"
          >
            <MailIcon className="text-brass" />
            <span className="font-sans text-[15.5px] text-charcoal group-hover:text-perch-blue transition-colors tracking-wide">
              perchindelhi@gmail.com
            </span>
          </a>
          <a
            href="tel:+918373976637"
            className="scroll-reveal group flex items-center justify-center gap-3 py-4 border-b border-brass/25 transition-colors hover:border-brass/50"
          >
            <PhoneIcon className="text-brass" width={18} height={18} />
            <span className="font-sans text-[15.5px] text-charcoal group-hover:text-perch-blue transition-colors tracking-wide">
              +91 83739 76637
            </span>
          </a>
        </div>

        {/* Social */}
        <div className="scroll-reveal mb-10">
          <p className="eyebrow mb-5">Follow Along</p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://instagram.com/perchindelhi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Perch on Instagram"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-brass/35 text-charcoal hover:bg-perch-blue hover:text-white hover:border-perch-blue transition-all duration-200"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://facebook.com/perchindelhi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Perch on Facebook"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-brass/35 text-charcoal hover:bg-perch-blue hover:text-white hover:border-perch-blue transition-all duration-200"
            >
              <FacebookIcon />
            </a>
          </div>
          <p className="italic-accent text-[15px] text-warm-gray mt-4">
            @perchindelhi · 12K+ on Instagram
          </p>
        </div>
      </div>
    </section>
  );
}
