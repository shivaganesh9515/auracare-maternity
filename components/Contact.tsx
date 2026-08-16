"use client";

import { CalendarCheck } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 px-6 bg-neutral-background relative">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
        {/* Left Content */}
        <div
          className="flex flex-col gap-6 md:gap-8 text-center md:text-left items-center md:items-start"
          data-animation-on-scroll=""
        >
          <span className="px-5 py-2 bg-neutral-surface border border-border-primary rounded-lg text-brand-primary text-sm font-medium tracking-wide w-fit uppercase">
            Get Started
          </span>
          <h2 className="font-primary text-3xl md:text-5xl text-text-primary leading-tight">
            Book Your First Prenatal Visit
          </h2>
          <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-md">
            Let us help you plan the safest and most beautiful journey for your
            family.
          </p>
        </div>

        {/* Right Form */}
        <div
          className="bg-neutral-surface p-6 md:p-12 rounded-[24px] md:rounded-[32px] border border-border-primary shadow-sm"
          data-animation-on-scroll=""
        >
          <form className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-text-primary">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Anjali Kumar"
                  className="px-5 py-3 rounded-xl border border-border-primary bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-text-primary">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+91 98XXX XXXXX"
                  className="px-5 py-3 rounded-xl border border-border-primary bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="group relative bg-brand-primary p-[2px] rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 mt-4"
            >
              <div className="relative w-full h-full rounded-full overflow-hidden bg-transparent flex items-center justify-center gap-3 py-4">
                <span className="relative z-10 text-white text-base font-bold">
                  Schedule Consultation
                </span>
                <div className="relative z-10 bg-white text-brand-primary w-9 h-9 rounded-full flex items-center justify-center ml-2">
                  <CalendarCheck className="w-3 h-3" />
                </div>
              </div>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
