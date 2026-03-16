"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// Pre-computed plate lines — avoids SSR/client float mismatch
const PLATE_LINES = [0, 60, 120, 180, 240, 300].map((a) => {
  const rad = (a * Math.PI) / 180;
  const r = (v: number) => Math.round(v * 100) / 100;
  return {
    x1: r(40 + 24 * Math.cos(rad)), y1: r(40 + 24 * Math.sin(rad)),
    x2: r(40 + 31 * Math.cos(rad)), y2: r(40 + 31 * Math.sin(rad)),
  };
});

const categories = [
  {
    name: "Dinner Sets",
    tag: "Everyday Luxury",
    desc: "Complete table settings crafted for daily rituals and special occasions alike.",
    color: "#C9933A",
    svg: (
      <svg width="120" height="120" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="32" fill="#F5E6C8" stroke="#C9933A" strokeWidth="1.5" />
        <circle cx="40" cy="40" r="24" stroke="#C9933A" strokeWidth="0.8" fill="none" opacity="0.45" />
        <circle cx="40" cy="40" r="14" fill="#FAF7F2" stroke="#C9933A" strokeWidth="0.8" />
        <circle cx="40" cy="40" r="5" fill="#C9933A" opacity="0.55" />
        {PLATE_LINES.map((l, i) => (
          <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="#C9933A" strokeWidth="1" opacity="0.5" />
        ))}
      </svg>
    ),
  },
  {
    name: "Tea Sets",
    tag: "Afternoon Elegance",
    desc: "Elegant ensembles for slow mornings and graceful afternoon gatherings.",
    color: "#C4622D",
    svg: (
      <svg width="120" height="120" viewBox="0 0 80 80" fill="none">
        <path d="M18 35 Q16 58 24 65 Q32 70 40 70 Q48 70 56 65 Q64 58 62 35 Z" fill="#F5E6C8" stroke="#C4622D" strokeWidth="1.5" />
        <ellipse cx="40" cy="35" rx="22" ry="5" fill="#C4622D" opacity="0.6" />
        <path d="M62 42 Q72 42 72 52 Q72 60 62 58" stroke="#C4622D" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <ellipse cx="40" cy="72" rx="30" ry="5" fill="#F5E6C8" stroke="#C4622D" strokeWidth="1" />
        <path d="M35 28 Q33 22 35 16" stroke="#C4622D" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
        <path d="M40 26 Q38 20 40 14" stroke="#C4622D" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
      </svg>
    ),
  },
  {
    name: "Glassware",
    tag: "Crystal Clear",
    desc: "Crystal-clarity in every stem and tumbler — for water, wine, and everything in between.",
    color: "#4A90B8",
    svg: (
      <svg width="120" height="120" viewBox="0 0 80 80" fill="none">
        <path d="M22 10 Q18 38 26 56 Q32 68 40 70 Q48 68 54 56 Q62 38 58 10 Z" fill="#F5E6C8" stroke="#4A90B8" strokeWidth="1.5" fillOpacity="0.7" />
        <ellipse cx="40" cy="10" rx="18" ry="4" stroke="#4A90B8" strokeWidth="1.2" fill="none" />
        <rect x="37" y="70" width="6" height="5" fill="#4A90B8" opacity="0.6" rx="1" />
        <ellipse cx="40" cy="76" rx="12" ry="3" fill="#F5E6C8" stroke="#4A90B8" strokeWidth="1" />
        <path d="M26 25 Q40 30 54 25" stroke="#4A90B8" strokeWidth="0.7" opacity="0.35" />
      </svg>
    ),
  },
  {
    name: "Serving Dishes",
    tag: "Statement Pieces",
    desc: "Statement platters and deep bowls built for abundance at the family table.",
    color: "#7B5EA7",
    svg: (
      <svg width="120" height="120" viewBox="0 0 80 80" fill="none">
        <path d="M8 38 Q6 60 20 68 Q30 74 40 74 Q50 74 60 68 Q74 60 72 38 Z" fill="#F5E6C8" stroke="#7B5EA7" strokeWidth="1.5" />
        <ellipse cx="40" cy="38" rx="32" ry="8" fill="#7B5EA7" opacity="0.6" />
        <ellipse cx="40" cy="40" rx="22" ry="5" fill="#FAF7F2" opacity="0.45" />
        <path d="M10 50 Q40 58 70 50" stroke="#7B5EA7" strokeWidth="0.7" opacity="0.35" />
      </svg>
    ),
  },
  {
    name: "Hotel & Restaurant",
    tag: "Professional Grade",
    desc: "Professional-grade bulk ware designed for commercial kitchens and hospitality.",
    color: "#2E8B57",
    svg: (
      <svg width="120" height="120" viewBox="0 0 80 80" fill="none">
        <path d="M12 45 Q12 20 40 18 Q68 20 68 45 Z" fill="#F5E6C8" stroke="#2E8B57" strokeWidth="1.5" />
        <rect x="8" y="45" width="64" height="8" rx="2" fill="#F5E6C8" stroke="#2E8B57" strokeWidth="1.2" />
        <ellipse cx="40" cy="19" rx="6" ry="4" fill="#2E8B57" opacity="0.75" />
        <circle cx="40" cy="16" r="3" fill="#2E8B57" />
        <ellipse cx="40" cy="60" rx="34" ry="4" fill="#F5E6C8" stroke="#2E8B57" strokeWidth="1" />
      </svg>
    ),
  },
  {
    name: "Gift Sets",
    tag: "Perfect Gifting",
    desc: "Beautifully curated boxes — the perfect expression for every milestone.",
    color: "#B8860B",
    svg: (
      <svg width="120" height="120" viewBox="0 0 80 80" fill="none">
        <rect x="15" y="38" width="50" height="34" rx="2" fill="#F5E6C8" stroke="#B8860B" strokeWidth="1.5" />
        <rect x="12" y="30" width="56" height="12" rx="2" fill="#FAF7F2" stroke="#B8860B" strokeWidth="1.2" />
        <rect x="36" y="30" width="8" height="42" fill="#B8860B" opacity="0.4" />
        <rect x="12" y="36" width="56" height="6" fill="#B8860B" opacity="0.35" />
        <path d="M30 30 Q28 22 36 28 Q40 30 44 28 Q52 22 50 30" fill="#B8860B" opacity="0.65" />
        <circle cx="40" cy="30" r="4" fill="#B8860B" />
      </svg>
    ),
  },
];

const TOTAL = categories.length;
const CARD_W = 320; // card width in px
const CARD_H = 440; // card height in px

export default function ProductCategories() {
  const [active, setActive] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(380); // pixel gap between card centers

  // Measure container and set responsive step
  useEffect(() => {
    const measure = () => {
      const w = containerRef.current?.offsetWidth ?? 1200;
      // Step = spacing between card centers. Show ~2.4 side cards on each side.
      setStep(Math.min(Math.max(w * 0.26, 260), 400));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const go = useCallback((dir: number) => {
    setActive((prev) => (prev + dir + TOTAL) % TOTAL);
  }, []);

  const resetAuto = useCallback(() => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => go(1), 2500);
  }, [go]);

  useEffect(() => {
    resetAuto();
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, [resetAuto]);

  // Drag / swipe
  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    setIsDragging(false);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (Math.abs(e.clientX - dragStartX.current) > 6) setIsDragging(true);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const diff = e.clientX - dragStartX.current;
    if (Math.abs(diff) > 50) { go(diff < 0 ? 1 : -1); resetAuto(); }
    setTimeout(() => setIsDragging(false), 50);
  };

  // Per-card style — pixel-based so no overlap
  const cardStyle = (rawOffset: number): React.CSSProperties => {
    // Wrap offset to stay in [-floor, +floor] range
    const half = Math.floor(TOTAL / 2);
    let offset = ((rawOffset % TOTAL) + TOTAL) % TOTAL;
    if (offset > half) offset -= TOTAL;

    const abs = Math.abs(offset);
    const sign = offset < 0 ? -1 : offset > 0 ? 1 : 0;

    const tx = sign * abs * step;
    const scale = abs === 0 ? 1 : abs === 1 ? 0.84 : abs === 2 ? 0.68 : 0.55;
    const rotY = abs === 0 ? 0 : -sign * (abs === 1 ? 18 : abs === 2 ? 32 : 42);
    const opacity = abs === 0 ? 1 : abs === 1 ? 0.9 : abs === 2 ? 0.6 : 0;
    const brightness = abs === 0 ? 1 : abs === 1 ? 0.78 : 0.55;
    const zIdx = 20 - abs * 4;

    return {
      transform: `translateX(${tx}px) scale(${scale}) rotateY(${rotY}deg)`,
      zIndex: zIdx,
      opacity,
      filter: abs === 0 ? "none" : `brightness(${brightness})`,
      pointerEvents: abs > 2 ? "none" : "auto",
    };
  };

  const cat = categories[active];

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #0C0906 0%, #110D09 55%, #0C0906 100%)" }}
    >
      {/* Dynamic ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(ellipse 55% 45% at 50% 65%, ${cat.color}1A 0%, transparent 70%)`,
        }}
      />

      <div className="w-full px-0 relative">
        {/* Header */}
        <div className="text-center mb-16 px-4">
          <div className="inline-flex items-center gap-2.5 mb-5" style={{ fontFamily: "var(--font-roboto)" }}>
            <div className="w-6 h-px bg-[#C9933A]" />
            <span className="text-[#C9933A] text-[11px] font-semibold tracking-[0.2em] uppercase">Our Collection</span>
            <div className="w-6 h-px bg-[#C9933A]" />
          </div>
          <h2
            style={{ fontFamily: "var(--font-roboto)", letterSpacing: "-0.02em" }}
            className="text-4xl md:text-5xl font-bold text-[#FAF7F2] mb-5"
          >
            Explore Our Collection
          </h2>
          <p style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2]/45 text-base font-light max-w-xl mx-auto leading-relaxed">
            Drag or use the arrows to browse — click any card to bring it forward.
          </p>
        </div>

        {/* ── Carousel ──────────────────────────────────────────── */}
        <div
          ref={containerRef}
          className="relative w-full select-none"
          style={{
            height: `${CARD_H + 60}px`,
            perspective: "1400px",
            perspectiveOrigin: "50% 40%",
            cursor: isDragging ? "grabbing" : "grab",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          {categories.map((c, i) => {
            const rawOffset = i - active;
            const style = cardStyle(rawOffset);
            const isActive = i === active;

            return (
              <div
                key={c.name}
                onClick={() => { if (!isDragging) { setActive(i); resetAuto(); } }}
                className="absolute top-1/2 left-1/2 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
                style={{
                  ...style,
                  width: `${CARD_W}px`,
                  height: `${CARD_H}px`,
                  marginTop: `-${CARD_H / 2}px`,
                  marginLeft: `-${CARD_W / 2}px`,
                  transformStyle: "preserve-3d",
                  cursor: isActive ? "default" : "pointer",
                }}
              >
                {/* Card */}
                <div
                  className="w-full h-full rounded-2xl flex flex-col overflow-hidden"
                  style={{
                    background: "linear-gradient(160deg, #1C1610 0%, #140E0A 100%)",
                    border: `1px solid ${isActive ? c.color + "55" : "rgba(255,255,255,0.06)"}`,
                    boxShadow: isActive
                      ? `0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px ${c.color}25, inset 0 1px 0 rgba(255,255,255,0.05)`
                      : "0 8px 32px rgba(0,0,0,0.3)",
                  }}
                >
                  {/* Illustration area */}
                  <div
                    className="flex items-center justify-center pt-10 pb-6 relative flex-shrink-0"
                    style={{
                      background: `radial-gradient(ellipse 90% 80% at 50% 65%, ${c.color}18 0%, transparent 70%)`,
                    }}
                  >
                    {isActive && (
                      <div
                        className="absolute w-40 h-40 rounded-full blur-3xl opacity-25 pointer-events-none"
                        style={{ backgroundColor: c.color }}
                      />
                    )}
                    <div className="relative z-10 transition-transform duration-500" style={{ transform: isActive ? "scale(1.05)" : "scale(0.95)" }}>
                      {c.svg}
                    </div>
                  </div>

                  {/* Gold rule */}
                  <div
                    className="mx-7 flex-shrink-0"
                    style={{
                      height: "1px",
                      background: `linear-gradient(to right, transparent, ${c.color}50, transparent)`,
                    }}
                  />

                  {/* Text */}
                  <div className="flex-1 px-7 py-6 flex flex-col">
                    <span
                      style={{ fontFamily: "var(--font-roboto)", color: c.color }}
                      className="text-[10px] font-semibold tracking-[0.22em] uppercase mb-2 block"
                    >
                      {c.tag}
                    </span>
                    <h3
                      style={{ fontFamily: "var(--font-roboto)", letterSpacing: "-0.01em" }}
                      className="text-[#FAF7F2] font-bold text-2xl mb-3 leading-snug"
                    >
                      {c.name}
                    </h3>
                    <p
                      style={{ fontFamily: "var(--font-roboto)" }}
                      className="text-[#FAF7F2]/45 text-sm font-light leading-relaxed flex-1"
                    >
                      {c.desc}
                    </p>

                    {/* Bottom row */}
                    <div
                      className="flex items-center justify-between mt-5 pt-4"
                      style={{ borderTop: `1px solid ${c.color}20` }}
                    >
                      <span
                        style={{ fontFamily: "var(--font-roboto)", color: c.color }}
                        className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase"
                      >
                        View Collection
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6h8M6 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span
                        style={{ fontFamily: "var(--font-roboto)" }}
                        className="text-[#FAF7F2]/20 text-xs font-medium tracking-widest"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Controls ──────────────────────────────────────────── */}
        <div className="flex items-center justify-center gap-8 mt-4 px-4">
          {/* Prev */}
          <button
            onClick={() => { go(-1); resetAuto(); }}
            className="cursor-pointer w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 border"
            style={{ borderColor: `${cat.color}45`, color: cat.color, backgroundColor: `${cat.color}12` }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M11 4L6 9l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2.5">
            {categories.map((c, i) => (
              <button
                key={i}
                onClick={() => { setActive(i); resetAuto(); }}
                className="cursor-pointer rounded-full transition-all duration-400"
                style={{
                  width: i === active ? "28px" : "8px",
                  height: "8px",
                  backgroundColor: i === active ? cat.color : `${cat.color}30`,
                }}
              />
            ))}
          </div>

          {/* Next */}
          <button
            onClick={() => { go(1); resetAuto(); }}
            className="cursor-pointer w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 border"
            style={{ borderColor: `${cat.color}45`, color: cat.color, backgroundColor: `${cat.color}12` }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Counter */}
        <p
          className="text-center mt-4"
          style={{ fontFamily: "var(--font-roboto)", color: cat.color, opacity: 0.5, fontSize: "11px", letterSpacing: "0.2em" }}
        >
          {String(active + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")} &nbsp;—&nbsp; {cat.name.toUpperCase()}
        </p>
      </div>
    </section>
  );
}
