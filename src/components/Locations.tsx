import {
  ArrowRightIcon,
  PinIcon,
  PhoneIcon,
  ClockIcon,
  Ornament,
} from "./Icons";

const locations = [
  {
    index: "01",
    name: "Khan Market",
    city: "Delhi",
    flagship: true,
    address: "71, 1st Floor, Khan Market, New Delhi — 110003",
    hours: "8 AM – 1 AM · Daily",
    note: "Flagship · Khan Market Metro (Violet Line)",
    maps: "https://maps.app.goo.gl/GCwSk9QRpWYR6N2b7",
    phone: "+918373976637",
  },
  {
    index: "02",
    name: "Vasant Vihar",
    city: "Delhi",
    flagship: false,
    address: "PVR Priya Complex, Basant Lok Market, Vasant Vihar",
    hours: "8 AM – 1 AM · Daily",
    note: "Two floors · smoker’s room available",
    maps: "https://maps.google.com/?q=Perch+Wine+Coffee+Bar+Vasant+Vihar+Delhi",
    phone: "+918373976637",
  },
  {
    index: "03",
    name: "Greater Kailash 2",
    city: "Delhi",
    flagship: false,
    address: "Unit M-31, Ground Floor, M Block Market, GK2",
    hours: "8 AM – 1 AM · Daily",
    note: "Ground floor · neighbourhood market",
    maps: "https://maps.google.com/?q=Perch+Wine+Coffee+Bar+GK2+Delhi",
    phone: "+918373976637",
  },
  {
    index: "04",
    name: "Sunder Nursery",
    city: "Delhi",
    flagship: false,
    address: "Inside Sunder Nursery Heritage Park, Nizamuddin — 110013",
    hours: "8 AM – 11 PM · Daily",
    note: "Park entry ticket required · closes earlier",
    maps: "https://maps.google.com/?q=Perch+Wine+Coffee+Bar+Sunder+Nursery+Delhi",
    phone: "+918373976637",
  },
  {
    index: "05",
    name: "Saket",
    city: "Delhi",
    flagship: false,
    address: "DLF Avenue, Saket, New Delhi",
    hours: "10:30 AM – 1 AM · Daily",
    note: "Mall location · open-concept seating",
    maps: "https://maps.google.com/?q=Perch+Wine+Coffee+Bar+Saket+Delhi",
    phone: "+918373976637",
  },
  {
    index: "06",
    name: "Bandra",
    city: "Mumbai",
    flagship: false,
    address: "Pali Hill, Bandra West, Mumbai",
    hours: "8 AM – 1 AM · Daily",
    note: "Our Mumbai outpost",
    maps: "https://maps.google.com/?q=Perch+Wine+Coffee+Bar+Bandra+Mumbai",
    phone: "+918373976637",
  },
];

export default function Locations() {
  return (
    <section id="locations" className="relative bg-warm-cream py-24 md:py-32 grain-soft">
      <div className="relative mx-auto max-w-[1200px] px-6 md:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <div className="scroll-reveal rule-ornament mb-6">
            <Ornament className="text-brass" />
            <span className="eyebrow">Visit Us</span>
          </div>
          <h2 className="scroll-reveal font-serif text-[32px] md:text-[44px] leading-[1.15] text-charcoal mb-4 tracking-[-0.01em]">
            Find your <span className="italic-accent text-brass font-light">Perch</span>
          </h2>
          <p className="scroll-reveal italic-accent text-[18px] text-warm-gray">
            Five locations across Delhi · One in Mumbai · Open seven days a week
          </p>
        </div>

        {/* Location grid */}
        <div className="scroll-reveal-stagger grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {locations.map((loc) => (
            <article
              key={loc.name}
              className="scroll-reveal premium-card rounded-[6px] p-7 md:p-8 relative"
            >
              {/* Header row */}
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="italic-accent text-brass text-[14px] tracking-widest">
                      No. {loc.index}
                    </span>
                    <span className="text-brass/40">·</span>
                    <span className="font-sans text-[10.5px] uppercase tracking-[2px] text-warm-gray">
                      {loc.city}
                    </span>
                    {loc.flagship && (
                      <>
                        <span className="text-brass/40">·</span>
                        <span className="font-sans text-[10.5px] uppercase tracking-[2px] text-terracotta">
                          Flagship
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="font-serif text-[24px] md:text-[28px] leading-tight text-charcoal tracking-[-0.01em]">
                    {loc.name}
                  </h3>
                </div>

                {/* Open status pill */}
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-olive/35 bg-olive/8">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-olive/60" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-olive" />
                  </span>
                  <span className="font-sans text-[10px] uppercase tracking-[1.5px] text-olive font-medium">
                    Open
                  </span>
                </span>
              </div>

              {/* Hairline */}
              <span className="block h-px w-10 bg-brass/40 mb-5" />

              {/* Details */}
              <div className="space-y-2.5 mb-6">
                <div className="flex items-start gap-2.5 text-warm-gray">
                  <PinIcon className="mt-0.5 shrink-0 text-brass" />
                  <p className="font-sans text-[14px] leading-[1.55]">
                    {loc.address}
                  </p>
                </div>
                <div className="flex items-start gap-2.5 text-charcoal">
                  <ClockIcon className="mt-0.5 shrink-0 text-brass" />
                  <p className="font-sans text-[14px] leading-[1.55]">
                    {loc.hours}
                  </p>
                </div>
                {loc.note && (
                  <p className="italic-accent text-[15px] text-warm-gray pl-6">
                    {loc.note}
                  </p>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 pt-4 border-t border-brass/15">
                <a
                  href={loc.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex-1 inline-flex items-center justify-center gap-2 font-sans text-[12px] font-medium uppercase tracking-[1.5px] bg-perch-blue text-white px-4 py-2.5 rounded-[2px] transition-all duration-200 hover:bg-deep-navy"
                >
                  Directions
                  <ArrowRightIcon
                    width={13}
                    height={13}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>
                <a
                  href={`tel:${loc.phone}`}
                  className="inline-flex items-center justify-center gap-2 font-sans text-[12px] font-medium uppercase tracking-[1.5px] border border-perch-blue/70 text-perch-blue px-5 py-2.5 rounded-[2px] transition-all duration-200 hover:bg-perch-blue hover:text-white"
                >
                  <PhoneIcon width={13} height={13} />
                  Call
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
