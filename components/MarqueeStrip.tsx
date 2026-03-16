const cats = [
  {
    label: "Dinner Sets",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" opacity="0.5" />
        <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" opacity="0.7" />
      </svg>
    ),
  },
  {
    label: "Tea Sets",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M6 10 Q5.5 17 8 19 Q10 21 12 21 Q14 21 16 19 Q18.5 17 18 10 Z" />
        <path d="M18 13 Q21 13 21 16 Q21 19 18 18" />
        <ellipse cx="12" cy="21.5" rx="7" ry="1.5" opacity="0.4" />
        <path d="M10 8 Q9.5 6 10 4" opacity="0.5" />
        <path d="M12 7.5 Q11.5 5.5 12 3.5" opacity="0.4" />
      </svg>
    ),
  },
  {
    label: "Serving Dishes",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M3 11 Q3 18 12 18 Q21 18 21 11 Z" />
        <ellipse cx="12" cy="11" rx="9" ry="2.5" />
        <path d="M6 21 L18 21" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    label: "Glassware",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M7 3 Q6 11 8.5 15.5 Q10 18 12 18 Q14 18 15.5 15.5 Q18 11 17 3 Z" />
        <line x1="12" y1="18" x2="12" y2="21" />
        <line x1="9" y1="21" x2="15" y2="21" />
        <path d="M8 7 Q12 9 16 7" opacity="0.4" />
      </svg>
    ),
  },
  {
    label: "Kitchen Accessories",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M8 3 L8 10 Q8 13 12 13 Q16 13 16 10 L16 3" />
        <line x1="12" y1="13" x2="12" y2="21" />
        <path d="M5 3 L5 8" />
        <path d="M5 11 L5 21" />
      </svg>
    ),
  },
  {
    label: "Hotel Crockery",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M4 13 Q4 6 12 5.5 Q20 6 20 13 Z" />
        <rect x="3" y="13" width="18" height="3" rx="1" />
        <line x1="12" y1="5.5" x2="12" y2="3" />
        <circle cx="12" cy="2.5" r="1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="18.5" rx="10" ry="1.5" opacity="0.4" />
      </svg>
    ),
  },
  {
    label: "Bone China",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="6" opacity="0.35" />
        <line x1="18" y1="12" x2="21" y2="12" opacity="0.5" />
        <line x1="13.85" y1="6.15" x2="15.98" y2="3.23" opacity="0.5" />
        <line x1="8.15" y1="6.15" x2="6.02" y2="3.23" opacity="0.5" />
        <line x1="6" y1="12" x2="3" y2="12" opacity="0.5" />
        <line x1="8.15" y1="17.85" x2="6.02" y2="20.77" opacity="0.5" />
      </svg>
    ),
  },
  {
    label: "Casseroles",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <rect x="3" y="10" width="18" height="9" rx="2" />
        <path d="M7 10 L7 7 Q7 6 8 6 L16 6 Q17 6 17 7 L17 10" />
        <line x1="10" y1="6" x2="10" y2="4" />
        <line x1="14" y1="6" x2="14" y2="4" />
        <line x1="1.5" y1="13" x2="3" y2="13" />
        <line x1="21" y1="13" x2="22.5" y2="13" />
      </svg>
    ),
  },
  {
    label: "Dessert Sets",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M8 6 Q8 3 12 3 Q16 3 16 6 Q16 10 12 11 Q8 10 8 6 Z" />
        <line x1="12" y1="11" x2="12" y2="17" />
        <ellipse cx="12" cy="17" rx="6" ry="1.5" />
        <path d="M6 19 L18 19" />
      </svg>
    ),
  },
  {
    label: "Mugs & Cups",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M5 6 L5 17 Q5 20 12 20 Q19 20 19 17 L19 6 Z" />
        <path d="M19 9 Q22 9 22 12 Q22 15 19 15" />
        <ellipse cx="12" cy="6" rx="7" ry="1.8" />
        <path d="M9 4 Q9 2.5 9.5 2" opacity="0.4" />
        <path d="M12 3.5 Q12 2 12.5 1.5" opacity="0.35" />
      </svg>
    ),
  },
];

const tripled = [...cats, ...cats, ...cats];

const Diamond = () => (
  <span className="mx-7 flex-shrink-0 opacity-35" style={{ color: "#C9933A" }}>
    <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
      <rect x="1" y="1" width="6" height="6" rx="0.5" transform="rotate(45 4 4)" />
    </svg>
  </span>
);

export default function MarqueeStrip() {
  return (
    <div
      id="products"
      className="relative overflow-hidden border-y border-[#C9933A]/20"
      style={{
        height: "130px",
        background: "linear-gradient(90deg, #0C0906 0%, #110D09 50%, #0C0906 100%)",
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[1.5px] pointer-events-none"
        style={{ background: "linear-gradient(to right, transparent, #C9933A, transparent)" }}
      />

      {/* Edge fades */}
      <div
        className="absolute left-0 top-0 bottom-0 w-40 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, #0C0906 30%, transparent)" }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-40 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, #0C0906 30%, transparent)" }}
      />

      {/* Scrolling track */}
      <div className="flex items-center h-full">
        <div className="marquee-track flex items-center w-max">
          {tripled.map((cat, i) => (
            <div key={i} className="flex items-center shrink-0">
              {/* Icon + Label together */}
              <div className="flex items-center gap-3.5">
                <span className="text-[#C9933A] opacity-75 flex-shrink-0">
                  {cat.icon}
                </span>
                <span
                  className="whitespace-nowrap select-none text-[#FAF7F2]"
                  style={{
                    fontFamily: "var(--font-roboto)",
                    fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)",
                    fontWeight: 600,
                    letterSpacing: "-0.01em",
                    lineHeight: 1,
                  }}
                >
                  {cat.label}
                </span>
              </div>
              <Diamond />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[1.5px] pointer-events-none"
        style={{ background: "linear-gradient(to right, transparent, #C9933A, transparent)" }}
      />
    </div>
  );
}
