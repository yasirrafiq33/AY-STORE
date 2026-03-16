"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";

const images = [
  {
    src: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=1200&q=85",
    cat: "Dinner Sets",
    tag: "Everyday Luxury",
    gridClass: "col-span-2 row-span-2", // hero tile
  },
  {
    src: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1200&q=85",
    cat: "Mugs & Cups",
    tag: "Morning Ritual",
    gridClass: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85",
    cat: "Glassware",
    tag: "Crystal Clear",
    gridClass: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1584990347449-a2f49e10c2b8?w=1200&q=85",
    cat: "Serving Bowls",
    tag: "Statement Pieces",
    gridClass: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1517260739337-6799d239ce83?w=1200&q=85",
    cat: "Tea Sets",
    tag: "Afternoon Elegance",
    gridClass: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1555695275-c27e3cc228c5?w=1200&q=85",
    cat: "Fine Dining",
    tag: "Curated Collection",
    gridClass: "col-span-1 row-span-1",
  },
];

type MousePos = { x: number; y: number };

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [mouse, setMouse] = useState<MousePos[]>(images.map(() => ({ x: 0.5, y: 0.5 })));
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scroll reveal
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setRevealed(true); io.disconnect(); } },
      { threshold: 0.1 }
    );
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent, i: number) => {
    const el = cardRefs.current[i];
    if (!el) return;
    const r = el.getBoundingClientRect();
    setMouse((prev) =>
      prev.map((m, idx) =>
        idx === i
          ? { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }
          : m
      )
    );
  }, []);

  const handleMouseLeave = useCallback((i: number) => {
    setHovered(null);
    setMouse((prev) => prev.map((m, idx) => (idx === i ? { x: 0.5, y: 0.5 } : m)));
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #EDE4D6 0%, #F8F3EC 40%, #EDE4D6 100%)" }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div
          className="text-center mb-12 transition-all duration-700"
          style={{ opacity: revealed ? 1 : 0, transform: revealed ? "none" : "translateY(28px)" }}
        >
          <div className="inline-flex items-center gap-2.5 mb-4" style={{ fontFamily: "var(--font-roboto)" }}>
            <div className="w-6 h-px bg-[#C9933A]" />
            <span className="text-[#C9933A] text-[11px] font-semibold tracking-[0.2em] uppercase">Our Gallery</span>
            <div className="w-6 h-px bg-[#C9933A]" />
          </div>
          <h2
            style={{ fontFamily: "var(--font-roboto)", letterSpacing: "-0.02em" }}
            className="text-4xl md:text-5xl font-bold text-[#1A1714] mb-4"
          >
            Crafted to <span style={{ color: "#C9933A" }}>Impress</span>
          </h2>
          <p
            style={{ fontFamily: "var(--font-roboto)" }}
            className="text-[#5C4A38]/65 text-base font-light max-w-lg mx-auto leading-relaxed"
          >
            Every piece chosen for its craftsmanship, finish, and timeless appeal.
          </p>
        </div>

        {/* ── Seamless Photo Grid ───────────────────────────────── */}
        <div
          className="grid grid-cols-3 gap-[3px] rounded-2xl overflow-hidden"
          style={{
            gridAutoRows: "280px",
            opacity: revealed ? 1 : 0,
            transform: revealed ? "none" : "translateY(40px) scale(0.98)",
            transition: "opacity 0.8s ease 0.15s, transform 0.8s ease 0.15s",
          }}
        >
          {images.map((img, i) => {
            const isHov = hovered === i;
            const mx = mouse[i].x;
            const my = mouse[i].y;
            // Parallax: image shifts opposite to mouse (depth illusion)
            const px = (mx - 0.5) * -14;
            const py = (my - 0.5) * -10;
            // Tilt: card tilts toward cursor
            const tiltX = (my - 0.5) * -6;
            const tiltY = (mx - 0.5) * 8;

            return (
              <div
                key={i}
                ref={(el) => { cardRefs.current[i] = el; }}
                className={`${img.gridClass} relative overflow-hidden`}
                style={{
                  transform: isHov ? `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)` : "perspective(800px) rotateX(0) rotateY(0) scale(1)",
                  transition: isHov ? "transform 0.12s ease" : "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
                  zIndex: isHov ? 10 : 1,
                  cursor: "pointer",
                  transformStyle: "preserve-3d",
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseMove={(e) => handleMouseMove(e, i)}
                onMouseLeave={() => handleMouseLeave(i)}
              >
                {/* Photo with parallax */}
                <div
                  className="absolute inset-[-8%] w-[116%] h-[116%]"
                  style={{
                    transform: isHov ? `translate(${px}px, ${py}px) scale(1)` : "translate(0,0) scale(1)",
                    transition: isHov ? "transform 0.12s ease" : "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
                  }}
                >
                  <Image
                    src={img.src}
                    alt={img.cat}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                {/* Base dark tint */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                  style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.08) 55%, transparent 100%)",
                    opacity: isHov ? 1 : 0.5,
                  }}
                />

                {/* Shine / glare on hover */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                  style={{
                    opacity: isHov ? 0.1 : 0,
                    background: `radial-gradient(circle at ${mx * 100}% ${my * 100}%, rgba(255,255,255,0.85) 0%, transparent 55%)`,
                  }}
                />

                {/* Gold top border on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none transition-opacity duration-400"
                  style={{
                    background: "linear-gradient(to right, transparent, #C9933A, #F5E6C8, #C9933A, transparent)",
                    opacity: isHov ? 1 : 0,
                  }}
                />

                {/* Label */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-5 pointer-events-none"
                  style={{
                    transform: isHov ? "translateY(0)" : "translateY(8px)",
                    opacity: isHov ? 1 : i === 0 ? 0.85 : 0.7,
                    transition: "transform 0.35s ease, opacity 0.35s ease",
                  }}
                >
                  <div
                    style={{ fontFamily: "var(--font-roboto)" }}
                    className="text-[#C9933A] text-[9px] font-semibold tracking-[0.22em] uppercase mb-1"
                  >
                    {img.tag}
                  </div>
                  <div
                    style={{ fontFamily: "var(--font-roboto)", letterSpacing: "-0.01em", fontSize: i === 0 ? "1.35rem" : "1.1rem" }}
                    className="text-white font-semibold leading-tight"
                  >
                    {img.cat}
                  </div>
                </div>

                {/* Index number top-right */}
                <div
                  className="absolute top-4 right-4 pointer-events-none transition-opacity duration-300"
                  style={{
                    fontFamily: "var(--font-roboto)",
                    color: "rgba(255,255,255,0.35)",
                    fontSize: "11px",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    opacity: isHov ? 0 : 1,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Footer row ───────────────────────────────────────── */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-5 mt-8"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? "none" : "translateY(20px)",
            transition: "opacity 0.7s ease 0.4s, transform 0.7s ease 0.4s",
          }}
        >
          {/* Stat pills */}
          <div className="flex items-center gap-4">
            {[["500+", "Designs"], ["6", "Categories"], ["COD", "Available"]].map(([val, lbl]) => (
              <div key={lbl} className="text-center">
                <div
                  style={{ fontFamily: "var(--font-roboto)", color: "#C9933A", letterSpacing: "-0.01em" }}
                  className="text-xl font-bold leading-none"
                >
                  {val}
                </div>
                <div
                  style={{ fontFamily: "var(--font-roboto)" }}
                  className="text-[#5C4A38]/55 text-[10px] font-medium tracking-widest uppercase mt-0.5"
                >
                  {lbl}
                </div>
              </div>
            ))}
          </div>

          <p style={{ fontFamily: "var(--font-roboto)" }} className="text-[#5C4A38]/55 text-lg italic">
            Retail &amp; wholesale — all across Pakistan
          </p>

          <a
            href="https://wa.me/923114370457"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#1A1714] hover:bg-[#C9933A] text-white font-semibold px-7 py-3 rounded-full text-sm transition-all duration-300 hover:shadow-xl hover:shadow-[#C9933A]/25 hover:scale-105 group"
            style={{ fontFamily: "var(--font-roboto)" }}
          >
            <svg width="16" height="16" viewBox="0 0 18 18" fill="currentColor" className="group-hover:scale-110 transition-transform duration-300">
              <path d="M9 1C4.58 1 1 4.58 1 9c0 1.42.38 2.76 1.04 3.92L1 17l4.18-1.08A8 8 0 109 1zm4.24 11.12c-.2.56-.98 1.04-1.38 1.1-.36.06-.82.1-1.32-.08A11.6 11.6 0 016.5 9.5a3.98 3.98 0 01-.84-2.12c0-.74.38-1.38.58-1.6.2-.22.44-.28.6-.28h.36c.14 0 .3-.06.46.36.16.42.54 1.28.6 1.38.06.1.1.22.02.36s-.1.22-.2.32c-.1.1-.2.22-.3.3-.1.1-.2.2-.08.4.12.2.52.82 1.12 1.32.76.6 1.4.78 1.6.88.2.1.32.08.44-.06.12-.14.5-.58.64-.78.14-.2.28-.16.46-.1.18.06 1.14.54 1.34.64.2.1.32.14.36.22.04.08.04.46-.16 1.02z" />
            </svg>
            View Full Catalogue
          </a>
        </div>
      </div>
    </section>
  );
}
