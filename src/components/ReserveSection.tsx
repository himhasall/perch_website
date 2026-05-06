"use client";

import { useState, FormEvent } from "react";
import { Ornament, WhatsAppIcon, ArrowRightIcon } from "./Icons";

const locationOptions = [
  "Khan Market",
  "Vasant Vihar",
  "GK2",
  "Sunder Nursery",
  "Saket",
  "Mumbai — Bandra",
];

const timeSlots = [
  "Morning (8 AM – 11 AM)",
  "Lunch (12 PM – 3 PM)",
  "Evening (4 PM – 7 PM)",
  "Night (8 PM – Close)",
];

export default function ReserveSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappUrl =
    "https://wa.me/918373976637?text=Hi!%20I'd%20like%20to%20reserve%20a%20table%20at%20Perch.";

  const labelClass =
    "block font-sans text-[10.5px] font-medium uppercase tracking-[2px] text-warm-cream/70 mb-2";
  const inputClass =
    "w-full bg-warm-cream/[0.03] text-warm-cream font-sans text-[15px] border border-warm-cream/15 rounded-[3px] px-4 py-3 transition-all duration-200 placeholder:text-warm-cream/30 hover:border-warm-cream/25";

  return (
    <section
      id="reserve"
      className="relative bg-deep-navy py-24 md:py-32 overflow-hidden"
    >
      {/* Atmospheric backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(80% 60% at 20% 0%, rgba(184,154,106,0.08) 0%, transparent 60%)," +
            "radial-gradient(60% 50% at 100% 100%, rgba(198,123,92,0.10) 0%, transparent 60%)",
        }}
      />
      {/* Top hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/30 to-transparent" />

      <div className="relative mx-auto max-w-[1200px] px-6 md:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="scroll-reveal rule-ornament mb-6 text-brass-light">
            <Ornament className="text-brass-light" />
            <span className="eyebrow text-brass-light">Reservations</span>
          </div>
          <h2 className="scroll-reveal font-serif text-[32px] md:text-[44px] leading-[1.15] text-warm-cream mb-4 tracking-[-0.01em]">
            A table, <span className="italic-accent text-brass-light font-light">waiting for you.</span>
          </h2>
          <p className="scroll-reveal font-sans text-[15.5px] leading-[1.7] text-warm-cream/65 max-w-[520px] mx-auto">
            Walk-ins are always welcome. But if you&rsquo;d like a table held —
            tell us a few details and we&rsquo;ll have it ready.
          </p>
        </div>

        <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="premium-card-dark rounded-[6px] p-10 text-center">
                <div className="rule-ornament mb-5 text-brass-light">
                  <Ornament className="text-brass-light" />
                  <span className="eyebrow text-brass-light">Received</span>
                </div>
                <h3 className="font-serif text-[28px] text-warm-cream mb-3">
                  Thank you.
                </h3>
                <p className="italic-accent text-[18px] text-brass-light mb-3">
                  See you at Perch.
                </p>
                <p className="font-sans text-[15px] leading-[1.7] text-warm-cream/70 max-w-[420px] mx-auto">
                  We&rsquo;ve received your reservation and will confirm within
                  thirty minutes via call or WhatsApp.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-7 font-sans text-[12px] font-medium uppercase tracking-[1.5px] text-brass-light hover:text-warm-cream transition-colors"
                >
                  ← Make another reservation
                </button>
              </div>
            ) : (
              <form
                id="reservation-form"
                onSubmit={handleSubmit}
                className="premium-card-dark rounded-[6px] p-7 md:p-9 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="res-location" className={labelClass}>
                      Location
                    </label>
                    <select
                      id="res-location"
                      name="location"
                      required
                      className={inputClass}
                      defaultValue=""
                    >
                      <option value="" disabled>Select location</option>
                      {locationOptions.map((loc) => (
                        <option key={loc} value={loc} className="bg-deep-navy">
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-date" className={labelClass}>Date</label>
                    <input
                      id="res-date"
                      name="date"
                      type="date"
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="res-time" className={labelClass}>Time</label>
                    <select
                      id="res-time"
                      name="time"
                      required
                      className={inputClass}
                      defaultValue=""
                    >
                      <option value="" disabled>Select time</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot} className="bg-deep-navy">
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-guests" className={labelClass}>Guests</label>
                    <select
                      id="res-guests"
                      name="guests"
                      required
                      className={inputClass}
                      defaultValue=""
                    >
                      <option value="" disabled>Number of guests</option>
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n} className="bg-deep-navy">
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-name" className={labelClass}>Name</label>
                    <input
                      id="res-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="res-phone" className={labelClass}>Phone</label>
                    <input
                      id="res-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="res-requests" className={labelClass}>
                    Special Requests
                    <span className="normal-case tracking-normal font-normal text-warm-cream/40 ml-1">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="res-requests"
                    name="requests"
                    rows={3}
                    placeholder="Birthday, dietary requirements, seating preference…"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  id="reservation-submit"
                  className="group w-full inline-flex items-center justify-center gap-3 font-sans text-[12.5px] font-medium uppercase tracking-[1.5px] bg-terracotta text-white py-4 rounded-[2px] transition-all duration-200 hover:bg-terracotta-dark hover:shadow-[0_8px_24px_-8px_rgba(198,123,92,0.6)]"
                >
                  Request Reservation
                  <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>

          {/* WhatsApp */}
          <div className="lg:col-span-2">
            <div className="premium-card-dark rounded-[6px] p-7 md:p-9 h-full flex flex-col">
              <span className="eyebrow text-brass-light mb-3">Direct Line</span>
              <h3 className="font-serif text-[26px] leading-tight text-warm-cream mb-2">
                Prefer WhatsApp?
              </h3>
              <p className="italic-accent text-[17px] text-brass-light mb-5">
                We usually reply within 15 minutes.
              </p>
              <span className="block h-px w-10 bg-brass/40 mb-5" />
              <p className="font-sans text-[14.5px] leading-[1.7] text-warm-cream/65 mb-7">
                Tap below to send us a message directly. Tell us the date,
                location, and party size — we&rsquo;ll confirm your table from
                there.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="whatsapp-reserve-btn"
                className="mt-auto inline-flex items-center justify-center gap-2.5 font-sans text-[12.5px] font-medium uppercase tracking-[1.5px] bg-whatsapp text-white px-6 py-3.5 rounded-[2px] transition-all duration-200 hover:bg-whatsapp-dark hover:shadow-[0_8px_24px_-8px_rgba(37,211,102,0.5)]"
              >
                <WhatsAppIcon width={18} height={18} />
                Reserve via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
