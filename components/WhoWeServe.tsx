"use client";

import { useState } from "react";

const tabs = [
  {
    id: "homes",
    label: "Homes & Families",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M2 8 L9 2 L16 8 L16 16 L12 16 L12 11 L6 11 L6 16 L2 16 Z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
      </svg>
    ),
    title: "Perfect for Every Home",
    description:
      "Upgrade your dining experience with our premium dinner sets, tea services, and everyday crockery. Whether you're hosting guests or enjoying a quiet family meal, AY Crockery adds elegance to your table.",
    points: [
      "Complete dinner sets (4, 6, 12 pieces)",
      "Tea sets with matching saucers",
      "Casseroles & serving dishes",
      "Affordable retail pricing",
      "COD available across Pakistan",
    ],
    cta: "Order on WhatsApp",
  },
  {
    id: "restaurants",
    label: "Restaurants & Cafes",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M4 2 L4 10 Q4 14 9 14 Q14 14 14 10 L14 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9 14 L9 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9 2 L9 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Built for Professional Kitchens",
    description:
      "Restaurant-grade crockery that handles the rigors of daily commercial use. Chip-resistant, dishwasher-safe, and available in bulk quantities with consistent quality across every batch.",
    points: [
      "Hotel & restaurant grade quality",
      "Bulk orders from 50+ pieces",
      "Consistent quality every batch",
      "Quick turnaround & delivery",
      "Custom logo printing available",
    ],
    cta: "Get a Quote",
  },
  {
    id: "events",
    label: "Event Planners & Caterers",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="4" width="14" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M2 8 L16 8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 2 L6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 2 L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="7" cy="12" r="1" fill="currentColor" />
        <circle cx="11" cy="12" r="1" fill="currentColor" />
      </svg>
    ),
    title: "Events That Leave an Impression",
    description:
      "From weddings to corporate dinners, our event crockery packages provide stunning table setups that impress every guest. Hire or purchase options available for large-scale events.",
    points: [
      "Wedding & walima packages",
      "Corporate event supply",
      "1000+ piece bulk availability",
      "Mixed category orders welcome",
      "Flexible payment terms",
    ],
    cta: "Plan Your Event",
  },
  {
    id: "wholesale",
    label: "Wholesale Buyers",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="10" width="5" height="6" rx="0.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <rect x="7" y="7" width="5" height="9" rx="0.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <rect x="12" y="4" width="5" height="12" rx="0.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M2 16 L17 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Maximum Value for Resellers",
    description:
      "Are you a shopkeeper, distributor, or online reseller? Get factory-direct pricing with maximum margins. We work with hundreds of wholesale partners across Pakistan.",
    points: [
      "Factory-direct wholesale rates",
      "No minimum order for retail",
      "500+ pieces for wholesale pricing",
      "Nationwide distribution network",
      "Exclusive dealer programs",
    ],
    cta: "Become a Dealer",
  },
];

export default function WhoWeServe() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24" style={{ background: "linear-gradient(180deg, #0D0A07 0%, #0A0806 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[#C9933A] text-xs tracking-widest uppercase font-medium mb-3">
            <div className="w-8 h-px bg-[#C9933A]" />
            Who We Serve
            <div className="w-8 h-px bg-[#C9933A]" />
          </div>
          <h2
            style={{ fontFamily: "var(--font-roboto)" }}
            className="text-4xl md:text-5xl font-bold text-[#FAF7F2]"
          >
            We Serve <span className="shimmer-text">Everyone</span>
          </h2>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 min-h-[44px] ${
                active === i
                  ? "bg-[#C9933A] text-[#0D0A07] shadow-lg shadow-[#C9933A]/25"
                  : "border border-white/10 text-[#FAF7F2]/55 hover:border-[#C9933A]/50 hover:text-[#C9933A]"
              }`}
            style={{ backgroundColor: active === i ? "#C9933A" : "rgba(255,255,255,0.04)" }}
            >
              <span
                className={active === i ? "text-[#FAF7F2]" : "text-[#C9933A]"}
              >
                {tab.icon}
              </span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content panel */}
        <div className="max-w-4xl mx-auto">
          {tabs.map((tab, i) => (
            <div
              key={tab.id}
              className={`transition-all duration-300 ${
                active === i ? "opacity-100 translate-y-0" : "opacity-0 absolute pointer-events-none -translate-y-2"
              }`}
              style={{ display: active === i ? "block" : "none" }}
            >
              <div className="rounded-3xl border border-[#C9933A]/18 p-8 md:p-10" style={{ background: "rgba(255,255,255,0.03)" }}>
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  {/* Left */}
                  <div className="flex-1">
                    <h3
                      style={{ fontFamily: "var(--font-roboto)" }}
                      className="text-2xl font-bold text-[#FAF7F2] mb-3"
                    >
                      {tab.title}
                    </h3>
                    <p className="text-[#FAF7F2]/55 text-sm leading-relaxed mb-6">
                      {tab.description}
                    </p>
                    <a
                      href="https://wa.me/923114370457"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#C9933A] hover:bg-[#B8822E] text-[#FAF7F2] font-semibold px-6 py-3 rounded-full text-sm transition-all duration-200 min-h-[44px] hover:shadow-lg hover:shadow-[#C9933A]/20"
                    >
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M9 1.5C4.86 1.5 1.5 4.86 1.5 9C1.5 10.38 1.86 11.7 2.52 12.84L1.5 16.5L5.28 15.48C6.39 16.08 7.68 16.5 9 16.5C13.14 16.5 16.5 13.14 16.5 9C16.5 4.86 13.14 1.5 9 1.5Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
                        <path d="M6.5 6.5 Q6.5 5.5 8 6 Q9 6.5 9.5 8 Q10 9 9.5 9.5 Q11 11.5 12 12 Q12.5 11.5 13 12 Q13.5 13 12.5 13.5 Q11 14 8 11 Q6.5 9 6.5 7 Z" fill="currentColor" opacity="0.8" />
                      </svg>
                      {tab.cta} on WhatsApp
                    </a>
                  </div>

                  {/* Divider */}
                  <div className="hidden md:block w-px bg-white/8 self-stretch" />

                  {/* Right — checklist */}
                  <div className="flex-shrink-0 md:w-64">
                    <div className="text-[#C9933A] text-xs tracking-widest uppercase font-medium mb-4">
                      What you get
                    </div>
                    <ul className="space-y-3">
                      {tab.points.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm text-[#FAF7F2]/75">
                          <div className="mt-0.5 w-4 h-4 rounded-full bg-[#C9933A]/15 flex items-center justify-center flex-shrink-0">
                            <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                              <path d="M1.5 4 L3 5.5 L6.5 2" stroke="#C9933A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
