"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "About", href: "#features" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1A1714]/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollTo("#home")}
            className="flex items-center gap-2.5 group"
          >
            <Image
              src="/logo-dark.png"
              alt="AY Crockery"
              width={40}
              height={40}
              className="rounded-full border border-[#C9933A]/30 group-hover:border-[#C9933A]/70 transition-colors"
            />
            <div className="text-left">
              <div
                style={{ fontFamily: "var(--font-roboto)" }}
                className="text-[#FAF7F2] font-bold text-lg leading-tight group-hover:text-[#C9933A] transition-colors"
              >
                AY Crockery
              </div>
              <div className="text-[#C9933A] text-[9px] tracking-widest uppercase leading-none">
                Premium Collection
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="cursor-pointer text-[#FAF7F2]/80 hover:text-[#C9933A] text-sm font-medium transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C9933A] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Button
              onClick={() => scrollTo("#contact")}
              className="hidden md:inline-flex text-[#FAF7F2] text-sm font-medium px-5 py-2 rounded-full"
              style={{
                backgroundColor: "var(--hero-accent, #C9933A)",
                transition: "background-color 1.5s ease, transform 0.2s ease",
              }}
            >
              Wholesale Enquiry
            </Button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-[#FAF7F2] p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-96 pb-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-1 pt-2 border-t border-white/10">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="cursor-pointer text-left text-[#FAF7F2]/80 hover:text-[#C9933A] hover:bg-white/5 px-3 py-3 rounded-lg text-sm font-medium transition-colors min-h-[44px]"
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => scrollTo("#contact")}
              className="mt-2 bg-[#C9933A] hover:bg-[#B8822E] text-[#FAF7F2] text-sm font-medium py-3 rounded-full min-h-[44px]"
            >
              Wholesale Enquiry
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
