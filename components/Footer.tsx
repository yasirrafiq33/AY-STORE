"use client";

import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "About", href: "#features" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
  { label: "Wholesale", href: "#contact" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61579578151912",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
        <path d="M18 9.06C18 4.06 13.97 0 9 0S0 4.06 0 9.06C0 13.58 3.29 17.32 7.59 18v-6.33H5.31V9.06h2.28V7.06C7.59 4.77 8.95 3.5 10.97 3.5c.98 0 2.01.18 2.01.18v2.23h-1.13c-1.12 0-1.46.7-1.46 1.41v1.7h2.49l-.4 2.61h-2.09V18C14.71 17.32 18 13.58 18 9.06z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/aycrockery/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
        <path d="M9 0C6.56 0 6.25.01 5.29.05 4.34.1 3.68.26 3.1.49 2.5.72 1.98 1.04 1.47 1.55.96 2.06.64 2.58.41 3.18.18 3.76.02 4.42.02 5.37-.01 6.33 0 6.64 0 9c0 2.36.01 2.67.05 3.63.05.95.21 1.61.44 2.19.23.6.55 1.12 1.06 1.63.51.51 1.03.83 1.63 1.06.58.23 1.24.39 2.19.44.96.05 1.27.05 3.63.05s2.67-.01 3.63-.05c.95-.05 1.61-.21 2.19-.44.6-.23 1.12-.55 1.63-1.06.51-.51.83-1.03 1.06-1.63.23-.58.39-1.24.44-2.19.04-.96.05-1.27.05-3.63s-.01-2.67-.05-3.63c-.05-.95-.21-1.61-.44-2.19A4.38 4.38 0 0016.45 1.55C15.94 1.04 15.42.72 14.82.49 14.24.26 13.58.1 12.63.05 11.67.01 11.36 0 9 0zm0 1.62c2.32 0 2.59.01 3.51.05.85.04 1.31.18 1.62.3.41.16.7.35.99.64.29.29.48.58.64.99.12.31.26.77.3 1.62.04.92.05 1.2.05 3.51 0 2.32-.01 2.59-.05 3.51-.04.85-.18 1.31-.3 1.62-.16.41-.35.7-.64.99-.29.29-.58.48-.99.64-.31.12-.77.26-1.62.3-.92.04-1.2.05-3.51.05s-2.59-.01-3.51-.05c-.85-.04-1.31-.18-1.62-.3-.41-.16-.7-.35-.99-.64-.29-.29-.48-.58-.64-.99-.12-.31-.26-.77-.3-1.62C1.63 11.59 1.62 11.32 1.62 9s.01-2.59.05-3.51c.04-.85.18-1.31.3-1.62.16-.41.35-.7.64-.99.29-.29.58-.48.99-.64.31-.12.77-.26 1.62-.3C6.41 1.63 6.68 1.62 9 1.62zm0 2.76A4.62 4.62 0 004.38 9 4.62 4.62 0 009 13.62 4.62 4.62 0 0013.62 9 4.62 4.62 0 009 4.38zm0 7.62A3 3 0 016 9a3 3 0 013-3 3 3 0 013 3 3 3 0 01-3 3zm5.88-7.8a1.08 1.08 0 11-2.16 0 1.08 1.08 0 012.16 0z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/923114370457",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
        <path d="M9 0C4.03 0 0 4.03 0 9c0 1.58.42 3.06 1.14 4.35L0 18l4.76-1.25A9 9 0 109 0zm5.12 12.39c-.23.64-1.13 1.17-1.56 1.24-.4.07-.9.1-1.45-.09a12.8 12.8 0 01-1.31-.49C7.48 12 6.3 10.18 6.2 10.04c-.1-.14-.78-1.04-.78-1.98s.49-1.41.67-1.61c.18-.2.39-.25.52-.25h.37c.12 0 .28-.05.44.33.16.38.54 1.32.59 1.42.05.1.08.22.02.34-.06.12-.09.2-.18.3-.09.1-.19.22-.27.3-.09.08-.18.17-.08.33.1.16.44.73.95 1.18.65.58 1.2.76 1.37.84.17.08.27.07.37-.04.1-.11.43-.5.54-.67.11-.17.22-.14.37-.08.15.06 1 .47 1.17.55.17.08.28.12.32.19.04.07.04.41-.19 1.05z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1A1714] text-[#FAF7F2]">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <Image
                src="/logo-dark.png"
                alt="AY Crockery"
                width={48}
                height={48}
                className="rounded-full border border-[#C9933A]/30"
              />
              <div>
                <div
                  style={{ fontFamily: "var(--font-roboto)" }}
                  className="text-[#FAF7F2] font-bold text-xl leading-tight"
                >
                  AY Crockery
                </div>
                <div className="text-[#C9933A] text-[9px] tracking-widest uppercase leading-none">
                  Premium Collection
                </div>
              </div>
            </div>
            <p className="text-[#FAF7F2]/50 text-sm leading-relaxed max-w-xs mb-6">
              Pakistan&apos;s premier crockery brand — bringing elegance to every
              table since day one. From retail to wholesale, we serve all of
              Pakistan.
            </p>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C9933A]/30 bg-[#C9933A]/10">
              <div className="w-2 h-2 rounded-full bg-[#C9933A] animate-pulse" />
              <span className="text-[#C9933A] text-xs font-medium tracking-wide">
                All across Pakistan — COD Available
              </span>
            </div>

            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-[#C9933A]/30 flex items-center justify-center text-[#FAF7F2]/60 hover:text-[#C9933A] hover:border-[#C9933A] hover:bg-[#C9933A]/10 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="text-[#C9933A] text-xs tracking-widest uppercase font-medium mb-5">
              Quick Links
            </div>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-[#FAF7F2]/60 hover:text-[#C9933A] text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-[#C9933A] transition-all duration-200" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-[#C9933A] text-xs tracking-widest uppercase font-medium mb-5">
              Contact Us
            </div>
            <ul className="space-y-3 text-sm text-[#FAF7F2]/60">
              <li className="flex items-start gap-2">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 flex-shrink-0">
                  <path d="M7 1C4.24 1 2 3.24 2 6C2 9.5 7 13 7 13C7 13 12 9.5 12 6C12 3.24 9.76 1 7 1ZM7 7.5C6.17 7.5 5.5 6.83 5.5 6C5.5 5.17 6.17 4.5 7 4.5C7.83 4.5 8.5 5.17 8.5 6C8.5 6.83 7.83 7.5 7 7.5Z" fill="#C9933A" opacity="0.7" />
                </svg>
                Lahore, Pakistan
              </li>
              <li className="flex items-start gap-2">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 flex-shrink-0">
                  <path d="M12 9.5L9.5 9.5C9.22 9.5 9 9.72 9 10V11C7.34 11 4 9.66 4 6H5C5.28 6 5.5 5.78 5.5 5.5V3C5.5 2.72 5.28 2.5 5 2.5H2.5C2.22 2.5 2 2.72 2 3C2 8.52 6.48 13 12 13C12.28 13 12.5 12.78 12.5 12.5V10C12.5 9.72 12.28 9.5 12 9.5Z" fill="#C9933A" opacity="0.7" />
                </svg>
                +92 311 4370457
              </li>
              <li className="flex items-start gap-2">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 flex-shrink-0">
                  <rect x="1" y="3" width="12" height="9" rx="1" stroke="#C9933A" strokeWidth="1.2" opacity="0.7" fill="none" />
                  <path d="M1 5L7 8.5L13 5" stroke="#C9933A" strokeWidth="1.2" opacity="0.7" />
                </svg>
                info@aycrockery.pk
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#FAF7F2]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF7F2]/40">
          <span>© {new Date().getFullYear()} AY Crockery. All rights reserved.</span>
          <span>Designed with ♥ in Pakistan</span>
        </div>
      </div>
    </footer>
  );
}
