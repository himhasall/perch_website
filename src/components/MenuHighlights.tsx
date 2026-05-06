import { CoffeeIcon, WineIcon, PlateIcon, ArrowRightIcon, Ornament } from "./Icons";

const menuItems = [
  {
    numeral: "I",
    Icon: CoffeeIcon,
    title: "Coffee Tonic",
    italic: "the house signature",
    description:
      "Specialty espresso lengthened with chilled tonic — bittersweet, bright, and the drink regulars come back for.",
  },
  {
    numeral: "II",
    Icon: WineIcon,
    title: "Global Wine List",
    italic: "by glass · by bottle",
    description:
      "From Mendoza to the Finger Lakes. A staff-led list with a pairing suggestion for every plate that lands at your table.",
  },
  {
    numeral: "III",
    Icon: PlateIcon,
    title: "Small Plates",
    italic: "made for sharing",
    description:
      "Crispy lotus stem in mustard caramel, avocado tartare, cheese boards — European tapas built around the wine.",
  },
];

export default function MenuHighlights() {
  return (
    <section id="menu" className="relative bg-off-white py-24 md:py-32 grain-soft">
      <div className="relative mx-auto max-w-[1200px] px-6 md:px-8">
        {/* Heading block */}
        <div className="text-center mb-16 md:mb-20">
          <div className="scroll-reveal rule-ornament mb-6">
            <Ornament className="text-brass" />
            <span className="eyebrow">The Menu</span>
          </div>
          <h2 className="scroll-reveal font-serif text-[32px] md:text-[44px] leading-[1.15] text-charcoal heading-rule tracking-[-0.01em]">
            What we&rsquo;re known for
          </h2>
        </div>

        {/* Cards */}
        <div className="scroll-reveal-stagger grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7 mb-16">
          {menuItems.map(({ numeral, Icon, title, italic, description }) => (
            <article
              key={title}
              className="scroll-reveal premium-card rounded-[6px] p-9 text-center relative"
            >
              {/* Roman numeral */}
              <span className="italic-accent absolute top-5 right-6 text-[15px] tracking-widest text-brass">
                {numeral}
              </span>

              {/* Icon */}
              <div className="flex justify-center mb-6 mt-2">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-brass/35 text-perch-blue">
                  <Icon width={26} height={26} />
                </span>
              </div>

              {/* Title */}
              <h3 className="font-serif text-[22px] md:text-[24px] leading-tight text-charcoal mb-1.5">
                {title}
              </h3>

              {/* Italic tagline */}
              <p className="italic-accent text-[15px] text-brass mb-4">
                {italic}
              </p>

              {/* Hairline divider */}
              <span className="block w-8 h-px bg-brass/40 mx-auto mb-4" />

              <p className="font-sans text-[14.5px] leading-[1.65] text-warm-gray">
                {description}
              </p>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="scroll-reveal text-center">
          <p className="italic-accent text-[17px] text-warm-gray mb-5">
            The full menu — all six locations, in one PDF.
          </p>
          <a
            href="#"
            className="group inline-flex items-center gap-3 font-sans text-[12.5px] font-medium uppercase tracking-[1.5px] bg-perch-blue text-white px-9 py-4 rounded-[2px] transition-all duration-200 hover:bg-deep-navy hover:shadow-[0_8px_24px_-8px_rgba(27,42,74,0.5)]"
          >
            View the Full Menu
            <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
