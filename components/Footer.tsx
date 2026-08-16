"use client";

import { Heart, ArrowRight } from "lucide-react";

const COLUMNS = [
  {
    title: "Maternity Care",
    links: [
      { label: "Prenatal Programs", href: "#" },
      { label: "Delivery Suites", href: "#services" },
      { label: "NICU Facilities", href: "#about" },
      { label: "Birthing Journey", href: "#process" },
    ],
  },
  {
    title: "Specialties",
    links: [
      { label: "Obstetrics", href: "#" },
      { label: "Gynaecology", href: "#" },
      { label: "Neonatology", href: "#" },
      { label: "Infertility/IVF", href: "#" },
    ],
  },
  {
    title: "Reach Us",
    links: [
      { label: "care@auracare.in", href: "#" },
      { label: "+91 11 4567 8900", href: "#" },
      { label: "DLF Phase 4, Gurgaon", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-surface py-20 border-t border-border-primary">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1 flex flex-col items-start gap-4 text-center md:text-left">
            <a href="/" className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-brand-primary" />
              <span className="font-primary text-3xl font-medium text-brand-primary">
                AuraCare
              </span>
            </a>
            <p className="text-text-secondary leading-relaxed max-w-sm mx-auto md:mx-0">
              A specialized center for women&apos;s health and neonatal care,
              dedicated to making every birth a beautiful memory.
            </p>
            <button className="group relative bg-brand-primary p-[2px] rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 mt-4 mx-auto md:mx-0">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-transparent flex items-center gap-3 pl-6 pr-1.5 py-1.5">
                <span className="relative z-10 text-white text-base font-medium">
                  Contact Care Team
                </span>
                <div className="relative z-10 bg-white text-brand-primary w-8 h-8 rounded-full flex items-center justify-center">
                  <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          </div>

          {/* Link Columns */}
          {COLUMNS.map((col) => (
            <div
              key={col.title}
              className="flex flex-col gap-4 text-center md:text-left"
            >
              <h4 className="font-medium text-lg text-text-primary">
                {col.title}
              </h4>
              {col.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-text-secondary hover:text-brand-primary transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-border-primary flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-text-secondary text-sm">
            Copyright &copy; AuraCare Maternity & Child Center 2025
          </p>
          <p className="text-text-secondary text-sm">
            Nurturing new beginnings with expert care.
          </p>
        </div>
      </div>
    </footer>
  );
}
