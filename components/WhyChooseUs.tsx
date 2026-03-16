"use client";

import { useEffect, useRef } from "react";

const features = [
  {
    title: "Premium Quality",
    desc: "Chip-resistant, color-fast glazes and dishwasher-safe finishes built for everyday luxury.",
    accent: "#7B2FBE",
    icon: (
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 20 L17 25 L28 14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "All Pakistan Delivery",
    desc: "Fast shipping via TCS & Leopards couriers. Cash on Delivery available nationwide.",
    accent: "#C9933A",
    icon: (
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
        <rect x="4" y="16" width="26" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M30 22 L36 22 L36 32 L30 32" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M30 16 L36 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="11" cy="33" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle cx="29" cy="33" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  {
    title: "Retail & Wholesale",
    desc: "Whether you need 1 piece or 1,000+, we accommodate every order with factory-direct ease.",
    accent: "#007070",
    icon: (
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
        <rect x="4" y="20" width="12" height="16" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <rect x="14" y="14" width="12" height="22" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <rect x="24" y="8" width="12" height="28" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M4 36 L36 36" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Best Prices",
    desc: "Factory-direct pricing with no middleman margins — premium crockery at honest value.",
    accent: "#C4622D",
    icon: (
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M20 10 L20 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M20 28 L20 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M15 15 Q15 12 20 12 Q25 12 25 16 Q25 20 20 20 Q25 20 25 24 Q25 28 20 28 Q15 28 15 25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  const blocksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const blocks = entry.target.querySelectorAll(".feature-block");
            blocks.forEach((block, i) => {
              setTimeout(() => block.classList.add("visible"), i * 120);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    if (blocksRef.current) observer.observe(blocksRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #F8F3EC 0%, #EDE4D6 60%, #F2EBE0 100%)" }}
    >
      {/* Subtle noise texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2.5 mb-4"
            style={{ fontFamily: "var(--font-roboto)" }}
          >
            <div className="w-6 h-px bg-[#C9933A]" />
            <span className="text-[#C9933A] text-[11px] font-semibold tracking-[0.2em] uppercase">
              Our Promise
            </span>
            <div className="w-6 h-px bg-[#C9933A]" />
          </div>
          <h2
            style={{ fontFamily: "var(--font-roboto)", letterSpacing: "-0.02em" }}
            className="text-4xl md:text-5xl font-bold text-[#1A1714] mb-4"
          >
            Why Choose Us
          </h2>
          <p
            style={{ fontFamily: "var(--font-roboto)" }}
            className="text-[#5C4A38]/70 text-base font-light max-w-xl mx-auto leading-relaxed"
          >
            Four pillars that set AY Crockery apart — from the first piece to a full bulk order.
          </p>
        </div>

        <div
          ref={blocksRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {features.map((feat, i) => (
            <div
              key={feat.title}
              className="feature-block group relative bg-white rounded-2xl p-7 border border-[#E8DDD0] hover:border-transparent transition-all duration-300 hover:shadow-xl cursor-default"
              style={{
                transitionDelay: `${i * 80}ms`,
                ["--hover-shadow" as string]: `0 20px 48px ${feat.accent}1A`,
              }}
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-6 right-6 h-0.5 rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ backgroundColor: feat.accent }}
              />

              {/* Icon */}
              <div
                className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${feat.accent}12`, color: feat.accent }}
              >
                {feat.icon}
              </div>

              {/* Title */}
              <h3
                style={{ fontFamily: "var(--font-roboto)", letterSpacing: "-0.01em" }}
                className="text-[#1A1714] font-semibold text-lg mb-2.5 leading-snug"
              >
                {feat.title}
              </h3>

              {/* Description */}
              <p
                style={{ fontFamily: "var(--font-roboto)" }}
                className="text-[#6B5440] text-sm font-light leading-relaxed"
              >
                {feat.desc}
              </p>

              {/* Bottom accent on hover */}
              <div
                className="mt-5 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ color: feat.accent }}
              >
                <div className="w-5 h-px" style={{ backgroundColor: feat.accent }} />
                <span
                  style={{ fontFamily: "var(--font-roboto)" }}
                  className="text-[10px] font-semibold tracking-widest uppercase"
                >
                  Learn More
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
