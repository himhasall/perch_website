import { CoffeeIcon, WineIcon, PlateIcon, Ornament } from "./Icons";

export default function BrandStory() {
  const features = [
    { Icon: CoffeeIcon, label: "Specialty Coffee", note: "Single-origin · Coffee Tonic" },
    { Icon: WineIcon, label: "Curated Wines", note: "Mendoza to Finger Lakes" },
    { Icon: PlateIcon, label: "Simple Food", note: "Mediterranean & tapas" },
  ];

  return (
    <section
      id="story"
      className="relative bg-warm-cream py-24 md:py-36 grain-soft overflow-hidden"
    >
      <div className="relative mx-auto max-w-[760px] px-6 md:px-8 text-center">
        {/* Eyebrow with rule */}
        <div className="scroll-reveal rule-ornament mb-7">
          <Ornament className="text-brass" />
          <span className="eyebrow">A Note from Perch</span>
        </div>

        {/* Heading */}
        <h2 className="scroll-reveal font-serif text-[32px] md:text-[48px] leading-[1.15] text-charcoal mb-6 tracking-[-0.01em]">
          An easy-going wine bar
          <br />
          <span className="italic-accent text-brass font-light">
            for unhurried hours.
          </span>
        </h2>

        {/* Body */}
        <p className="scroll-reveal font-sans text-[16.5px] md:text-[17px] leading-[1.75] text-warm-gray max-w-[600px] mx-auto mb-14">
          Perch is where slow mornings turn into long evenings. We bring together
          specialty coffee, a curated global wine list, and simple
          European-inspired food — in spaces designed to make you stay a little
          longer.
        </p>

        {/* Features — three columns separated by hairlines */}
        <div className="scroll-reveal-stagger grid grid-cols-1 sm:grid-cols-3 sm:divide-x sm:divide-brass/25 border-y border-brass/25 py-10">
          {features.map(({ Icon, label, note }) => (
            <div
              key={label}
              className="scroll-reveal flex flex-col items-center gap-3 px-4 py-4 sm:py-0"
            >
              <Icon className="text-perch-blue/85" />
              <span className="font-serif text-[19px] text-charcoal leading-tight">
                {label}
              </span>
              <span className="italic-accent text-[15px] text-warm-gray leading-tight">
                {note}
              </span>
            </div>
          ))}
        </div>

        {/* Closing flourish */}
        <div className="scroll-reveal mt-14 flex items-center justify-center gap-3 text-brass">
          <span className="h-px w-8 bg-current opacity-50" />
          <Ornament />
          <span className="h-px w-8 bg-current opacity-50" />
        </div>
      </div>
    </section>
  );
}
