"use client";

import { useState, useEffect, useCallback } from "react";

const testimonials = [
  {
    name: "Fatima Malik",
    city: "Lahore",
    stars: 5,
    text: "Absolutely stunning dinner set! The quality exceeded my expectations. The gold rim detailing is just beautiful. Will definitely be ordering again for my daughter's wedding.",
    initials: "FM",
  },
  {
    name: "Bilal Ahmed",
    city: "Karachi",
    stars: 5,
    text: "Ordered 200 pieces for our restaurant and every single piece was perfect. Fast delivery through TCS and COD made it so convenient. AY Crockery is our go-to supplier now.",
    initials: "BA",
  },
  {
    name: "Sana Rehman",
    city: "Islamabad",
    stars: 5,
    text: "The tea set I ordered is absolutely gorgeous. My guests always compliment it. Premium quality at a price that doesn't break the bank. Highly recommend!",
    initials: "SR",
  },
  {
    name: "Tariq Hussain",
    city: "Faisalabad",
    stars: 5,
    text: "As a shopkeeper, I've been ordering wholesale from AY Crockery for 2 years. Consistent quality, great prices, and they always deliver on time. Best crockery supplier in Pakistan.",
    initials: "TH",
  },
];

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill={filled ? "#C9933A" : "none"} stroke="#C9933A" strokeWidth="1.2">
    <path d="M8 1.5 L9.8 5.8 L14.5 6.2 L11 9.4 L12.1 14 L8 11.5 L3.9 14 L5 9.4 L1.5 6.2 L6.2 5.8 Z" />
  </svg>
);

const QuoteMark = () => (
  <svg width="48" height="36" viewBox="0 0 48 36" fill="none" className="opacity-20">
    <path d="M0 36 Q6 18 18 0 L24 4 Q15 18 18 36 Z" fill="#C9933A" />
    <path d="M24 36 Q30 18 42 0 L48 4 Q39 18 42 36 Z" fill="#C9933A" />
  </svg>
);

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);

  const goTo = useCallback((index: number) => {
    setFading(true);
    setTimeout(() => {
      setCurrent(index);
      setFading(false);
    }, 250);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #0D0A07 0%, #120E0A 100%)" }}>
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(201,147,58,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-[#C9933A] text-xs tracking-widest uppercase font-medium mb-3">
            <div className="w-8 h-px bg-[#C9933A]" />
            Testimonials
            <div className="w-8 h-px bg-[#C9933A]" />
          </div>
          <h2
            style={{ fontFamily: "var(--font-roboto)" }}
            className="text-4xl md:text-5xl font-bold text-[#FAF7F2]"
          >
            What Our <span className="shimmer-text">Customers Say</span>
          </h2>
        </div>

        {/* Card */}
        <div
          className="bg-[#FAF7F2]/5 border border-[#C9933A]/20 rounded-3xl p-8 md:p-12 text-center transition-opacity duration-250"
          style={{ opacity: fading ? 0 : 1 }}
        >
          <div className="flex justify-center mb-6">
            <QuoteMark />
          </div>

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {[1, 2, 3, 4, 5].map((s) => (
              <StarIcon key={s} filled={s <= t.stars} />
            ))}
          </div>

          {/* Text */}
          <p
            style={{ fontFamily: "var(--font-roboto)", fontSize: "clamp(1.1rem, 2vw, 1.35rem)" }}
            className="text-[#FAF7F2]/85 leading-relaxed mb-8 italic max-w-2xl mx-auto"
          >
            &ldquo;{t.text}&rdquo;
          </p>

          {/* Author */}
          <div className="flex items-center justify-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#C9933A] flex items-center justify-center text-[#FAF7F2] font-bold text-sm">
              {t.initials}
            </div>
            <div className="text-left">
              <div className="text-[#FAF7F2] font-semibold text-sm">{t.name}</div>
              <div className="text-[#C9933A]/70 text-xs">{t.city}, Pakistan</div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="rounded-full transition-all duration-300 min-w-[24px] min-h-[24px] flex items-center justify-center"
              aria-label={`Go to testimonial ${i + 1}`}
            >
              <span
                className="block rounded-full transition-all duration-300"
                style={{
                  width: i === current ? 20 : 8,
                  height: 8,
                  backgroundColor: i === current ? "#C9933A" : "rgba(201,147,58,0.3)",
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
