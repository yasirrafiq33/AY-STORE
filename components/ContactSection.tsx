"use client";

import { useEffect, useRef } from "react";

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll(".reveal");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add("visible"), i * 100);
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.1 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="relative overflow-hidden py-24 bg-[#0D0A07]">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,147,58,0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Header */}
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 text-[#C9933A] text-xs tracking-widest uppercase font-medium mb-3">
            <div className="w-8 h-px bg-[#C9933A]" />
            Get In Touch
            <div className="w-8 h-px bg-[#C9933A]" />
          </div>
          <h2
            style={{ fontFamily: "var(--font-roboto)" }}
            className="text-4xl md:text-5xl font-bold text-[#FAF7F2] mb-3"
          >
            Ready to <span className="shimmer-text">Order?</span>
          </h2>
          <p
            style={{ fontFamily: "var(--font-roboto)" }}
            className="text-[#FAF7F2]/50 text-xl italic max-w-md mx-auto"
          >
            We respond within minutes — let&apos;s find the perfect crockery for you
          </p>
        </div>

        {/* Primary WhatsApp CTA */}
        <div className="reveal mb-10">
          <a
            href="https://wa.me/923114370457"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 p-6 rounded-2xl border border-[#25D366]/30 hover:border-[#25D366]/60 hover:scale-[1.01] transition-all duration-300 max-w-2xl mx-auto"
            style={{ backgroundColor: "rgba(37,211,102,0.07)" }}
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#25D366] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="white">
                  <path d="M14 2C7.37 2 2 7.37 2 14c0 2.2.6 4.26 1.62 6.04L2 26l6.14-1.6A12 12 0 1014 2zm6.6 17.72c-.32.88-1.54 1.64-2.18 1.74-.6.1-1.36.14-2.2-.14a19.4 19.4 0 01-2.06-.78C11.04 19 9.04 16.62 8.86 16.38c-.18-.24-1.44-1.92-1.44-3.66s.9-2.6 1.22-2.96c.32-.36.7-.44.94-.44h.58c.2 0 .46-.08.72.56.26.64.86 2.1.94 2.26.08.16.14.34.02.54-.12.2-.18.32-.34.5-.16.18-.34.4-.48.54-.16.14-.32.3-.14.6.18.3.82 1.36 1.76 2.2 1.2.98 2.2 1.28 2.52 1.42.32.14.5.12.68-.08.18-.2.76-.88.96-1.18.2-.3.4-.24.68-.14.28.1 1.78.84 2.08.98.3.14.5.2.58.32.08.12.08.68-.24 1.56z" />
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2] font-semibold text-lg">
                  Chat &amp; Order on WhatsApp
                </div>
                <div className="text-[#25D366] text-sm mt-0.5">+92 311 4370457 · Available 9am–10pm</div>
              </div>
            </div>
            <div className="flex-shrink-0 w-10 h-10 rounded-full border border-[#25D366]/30 flex items-center justify-center text-[#25D366] group-hover:border-[#25D366] group-hover:bg-[#25D366]/10 transition-all duration-300">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 9h12M11 5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </a>
        </div>

        {/* Two-column: social channels + enquiry CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">

          {/* Left — social channels */}
          <div className="reveal flex flex-col gap-4">
            <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2] font-semibold text-xl mb-1">
              Other Ways to Reach Us
            </div>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/profile.php?id=61579578151912"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-4 rounded-xl border border-white/8 hover:border-[#1877F2]/50 hover:bg-[#1877F2]/8 transition-all duration-250"
              style={{ backgroundColor: "rgba(255,255,255,0.03)" }}
            >
              <div className="w-11 h-11 rounded-xl bg-[#1877F2]/15 flex items-center justify-center flex-shrink-0 group-hover:bg-[#1877F2]/25 transition-colors">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="#1877F2">
                  <path d="M20 10.06C20 4.51 15.52 0 10 0S0 4.51 0 10.06C0 15.08 3.66 19.24 8.44 20v-7.03H5.9v-2.91h2.54V7.85c0-2.52 1.5-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.9h2.77l-.44 2.91h-2.33V20C16.34 19.24 20 15.08 20 10.06z" />
                </svg>
              </div>
              <div className="flex-1">
                <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2] text-sm font-medium">Facebook</div>
                <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2]/40 text-xs mt-0.5">AY Crockery · Message us</div>
              </div>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="opacity-30 group-hover:opacity-70 group-hover:translate-x-1 transition-all">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="#FAF7F2" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/aycrockery/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-4 rounded-xl border border-white/8 hover:border-[#E1306C]/50 hover:bg-[#E1306C]/8 transition-all duration-250"
              style={{ backgroundColor: "rgba(255,255,255,0.03)" }}
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F77737]/20 to-[#E1306C]/20 flex items-center justify-center flex-shrink-0 group-hover:from-[#F77737]/35 group-hover:to-[#E1306C]/35 transition-all">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="url(#igGrad2)">
                  <defs>
                    <linearGradient id="igGrad2" x1="0" y1="20" x2="20" y2="0">
                      <stop stopColor="#F77737" />
                      <stop offset="1" stopColor="#E1306C" />
                    </linearGradient>
                  </defs>
                  <path d="M10 0C7.28 0 6.94.01 5.88.06 4.82.11 4.09.28 3.45.52c-.66.26-1.22.6-1.77 1.16C1.11 2.23.77 2.79.51 3.45.28 4.09.1 4.82.06 5.88.01 6.94 0 7.28 0 10s.01 3.06.06 4.12c.05 1.06.22 1.79.45 2.43.26.66.6 1.22 1.16 1.77.55.55 1.11.9 1.77 1.16.64.23 1.37.4 2.43.45C6.94 19.99 7.28 20 10 20s3.06-.01 4.12-.06c1.06-.05 1.79-.22 2.43-.45.66-.26 1.22-.6 1.77-1.16.55-.55.9-1.11 1.16-1.77.23-.64.4-1.37.45-2.43.05-1.06.06-1.4.06-4.12s-.01-3.06-.06-4.12C19.9 4.82 19.72 4.09 19.49 3.45c-.26-.66-.6-1.22-1.16-1.77C17.77 1.11 17.21.77 16.55.52 15.91.28 15.18.1 14.12.06 13.06.01 12.72 0 10 0zm0 1.8c2.27 0 2.54.01 3.44.05.83.04 1.28.18 1.58.3.4.16.68.34.98.64.3.3.48.59.64.98.12.3.26.75.3 1.58.04.9.05 1.17.05 3.44s-.01 2.54-.05 3.44c-.04.83-.18 1.28-.3 1.58-.16.4-.34.68-.64.98-.3.3-.59.48-.98.64-.3.12-.75.26-1.58.3-.9.04-1.17.05-3.44.05s-2.54-.01-3.44-.05c-.83-.04-1.28-.18-1.58-.3-.4-.16-.68-.34-.98-.64-.3-.3-.48-.59-.64-.98-.12-.3-.26-.75-.3-1.58C1.81 12.54 1.8 12.27 1.8 10s.01-2.54.05-3.44c.04-.83.18-1.28.3-1.58.16-.4.34-.68.64-.98.3-.3.59-.48.98-.64.3-.12.75-.26 1.58-.3.9-.04 1.17-.05 3.44-.05zm0 3.06a5.14 5.14 0 100 10.28A5.14 5.14 0 0010 4.86zm0 8.48a3.34 3.34 0 110-6.68 3.34 3.34 0 010 6.68zm6.54-8.68a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2] text-sm font-medium">Instagram</div>
                <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2]/40 text-xs mt-0.5">@aycrockery · Follow for updates</div>
              </div>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="opacity-30 group-hover:opacity-70 group-hover:translate-x-1 transition-all">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="#FAF7F2" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </a>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mt-2">
              {[
                { val: "5000+", label: "Happy Customers" },
                { val: "500+", label: "Products" },
                { val: "100+", label: "Cities" },
              ].map((s) => (
                <div key={s.val} className="text-center p-3 rounded-xl border border-[#C9933A]/15 bg-[#C9933A]/5">
                  <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#C9933A] font-bold text-xl">{s.val}</div>
                  <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2]/40 text-[10px] mt-0.5 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — simple enquiry CTA */}
          <div className="reveal flex flex-col gap-5">
            <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2] font-semibold text-xl">
              Send an Enquiry
            </div>

            <p style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2]/50 text-sm font-light leading-relaxed">
              Tap the button below to open WhatsApp and send us your enquiry directly. We&apos;ll get back to you within minutes.
            </p>

            {/* Retail */}
            <a
              href="https://wa.me/923114370457?text=Hello%20AY%20Crockery%2C%20I%20am%20interested%20in%20retail%20orders."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 rounded-2xl border border-[#25D366]/25 hover:border-[#25D366]/60 hover:scale-[1.02] transition-all duration-300"
              style={{ backgroundColor: "rgba(37,211,102,0.06)" }}
            >
              <div className="w-12 h-12 rounded-xl bg-[#25D366]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#25D366]/30 transition-colors">
                <svg width="22" height="22" viewBox="0 0 28 28" fill="#25D366">
                  <path d="M14 2C7.37 2 2 7.37 2 14c0 2.2.6 4.26 1.62 6.04L2 26l6.14-1.6A12 12 0 1014 2zm6.6 17.72c-.32.88-1.54 1.64-2.18 1.74-.6.1-1.36.14-2.2-.14a19.4 19.4 0 01-2.06-.78C11.04 19 9.04 16.62 8.86 16.38c-.18-.24-1.44-1.92-1.44-3.66s.9-2.6 1.22-2.96c.32-.36.7-.44.94-.44h.58c.2 0 .46-.08.72.56.26.64.86 2.1.94 2.26.08.16.14.34.02.54-.12.2-.18.32-.34.5-.16.18-.34.4-.48.54-.16.14-.32.3-.14.6.18.3.82 1.36 1.76 2.2 1.2.98 2.2 1.28 2.52 1.42.32.14.5.12.68-.08.18-.2.76-.88.96-1.18.2-.3.4-.24.68-.14.28.1 1.78.84 2.08.98.3.14.5.2.58.32.08.12.08.68-.24 1.56z" />
                </svg>
              </div>
              <div className="flex-1">
                <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2] text-sm font-semibold">Retail Enquiry</div>
                <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2]/40 text-xs mt-0.5">For home &amp; personal orders</div>
              </div>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#25D366] opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </a>

            {/* Wholesale */}
            <a
              href="https://wa.me/923114370457?text=Hello%20AY%20Crockery%2C%20I%20am%20interested%20in%20wholesale%20bulk%20orders."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 rounded-2xl border border-[#C9933A]/25 hover:border-[#C9933A]/60 hover:scale-[1.02] transition-all duration-300"
              style={{ backgroundColor: "rgba(201,147,58,0.06)" }}
            >
              <div className="w-12 h-12 rounded-xl bg-[#C9933A]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#C9933A]/30 transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9933A" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="3" y="10" width="18" height="11" rx="2" />
                  <path d="M7 10V7a5 5 0 0110 0v3" />
                </svg>
              </div>
              <div className="flex-1">
                <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2] text-sm font-semibold">Wholesale Enquiry</div>
                <div style={{ fontFamily: "var(--font-roboto)" }} className="text-[#FAF7F2]/40 text-xs mt-0.5">For bulk &amp; business orders</div>
              </div>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#C9933A] opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
