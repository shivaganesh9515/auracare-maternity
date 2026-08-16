"use client";

import { useState, useEffect } from "react";
import { Heart, ChevronDown, Menu, X, ArrowRight } from "lucide-react";

const SPECIALTIES = [
  {
    icon: "🍼",
    title: "Obstetrics",
    desc: "Complete maternity & birthing care",
  },
  {
    icon: "🩺",
    title: "Pediatrics",
    desc: "Specialized neonatal & child care",
  },
  {
    icon: "🔬",
    title: "IVF & Fertility",
    desc: "Advanced reproductive medicine",
  },
];

const ABOUT_LINKS = [
  { label: "Our Facility", href: "#about" },
  { label: "Specialties", href: "#services" },
  { label: "Impact Stories", href: "#packages" },
];

const NAV_LINKS = [
  { label: "Specialties", href: "#services" },
  { label: "Our Facility", href: "#about" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", mobileOpen);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-border-primary shadow-sm py-4"
            : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-12">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 text-brand-primary">
              <Heart className="w-6 h-6" />
              <span className="font-primary text-2xl font-semibold tracking-tight text-text-primary">
                AuraCare
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex gap-8 text-sm font-medium text-text-secondary tracking-wide">
              {/* Specialties Dropdown */}
              <div className="group relative py-4">
                <button className="flex items-center gap-1.5 hover:text-brand-primary transition bg-transparent border-none p-0 cursor-pointer">
                  Specialties
                  <ChevronDown className="w-2.5 h-2.5 opacity-50 group-hover:rotate-180 transition-transform" />
                </button>
                <div className="dropdown-content absolute top-full left-0 w-[420px] bg-white rounded-2xl shadow-2xl border border-border-primary p-4 z-50">
                  <div className="grid grid-cols-1 gap-2">
                    {SPECIALTIES.map((s) => (
                      <a
                        key={s.title}
                        href="#services"
                        className="flex items-start gap-4 p-3 rounded-xl hover:bg-neutral-surface transition group/item"
                      >
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-brand-primary border border-border-primary bg-neutral-surface transition group-hover/item:border-brand-primary group-hover/item:bg-brand-primary group-hover/item:text-white text-lg">
                          {s.icon}
                        </div>
                        <div>
                          <div className="font-bold text-text-primary mb-0.5">
                            {s.title}
                          </div>
                          <div className="text-xs text-text-secondary font-normal">
                            {s.desc}
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* About Dropdown */}
              <div className="group relative py-4">
                <button className="flex items-center gap-1.5 hover:text-brand-primary transition bg-transparent border-none p-0 cursor-pointer">
                  About Us
                  <ChevronDown className="w-2.5 h-2.5 opacity-50 group-hover:rotate-180 transition-transform" />
                </button>
                <div className="dropdown-content absolute top-full left-0 w-[220px] bg-white rounded-2xl shadow-2xl border border-border-primary p-2 z-50">
                  {ABOUT_LINKS.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      className="block px-4 py-3 rounded-xl hover:bg-neutral-surface text-text-secondary hover:text-brand-primary font-medium transition text-xs"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>

              <a href="#packages" className="py-4 hover:text-brand-primary transition">
                Packages
              </a>
              <a href="#contact" className="py-4 hover:text-brand-primary transition">
                Contact
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Desktop CTA */}
            <button className="hidden md:flex group relative bg-brand-primary p-[2px] rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-transparent flex items-center gap-3 pl-6 pr-1.5 py-1.5">
                <span className="relative z-10 text-white text-base font-medium">
                  Book Now
                </span>
                <div className="relative z-10 bg-white text-brand-primary w-8 h-8 rounded-full flex items-center justify-center">
                  <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </button>

            {/* Mobile Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden flex flex-col gap-1.5 p-2 z-[60] transition-all duration-300 ${
                mobileOpen ? "active" : ""
              }`}
            >
              <span className="w-6 h-0.5 bg-brand-primary transition-all duration-300 origin-center block" />
              <span className="w-6 h-0.5 bg-brand-primary transition-all duration-300 block" />
              <span className="w-6 h-0.5 bg-brand-primary transition-all duration-300 origin-center block" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 bg-white z-[90] flex flex-col p-8 md:hidden ${
          mobileOpen ? "active" : ""
        }`}
      >
        <div className="flex flex-col gap-6 mt-20">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="text-2xl font-primary font-semibold text-text-primary"
            >
              {l.label}
            </a>
          ))}
          <button className="group relative bg-brand-primary p-[2px] rounded-full shadow-lg transition-all duration-300 mt-4">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-transparent flex items-center gap-3 pl-8 pr-1.5 py-3">
              <span className="relative z-10 text-white text-lg font-medium">
                Book Consultation
              </span>
              <div className="relative z-10 bg-white text-brand-primary w-10 h-10 rounded-full flex items-center justify-center ml-auto">
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </button>
        </div>
      </div>
    </>
  );
}
