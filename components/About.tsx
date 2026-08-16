"use client";

import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="bg-neutral-surface text-text-primary pt-20 md:pt-24 pb-16 rounded-t-[2rem] md:rounded-t-[3rem] relative z-10 shadow-2xl -mt-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center md:text-left" data-animation-on-scroll="">
            <div className="inline-flex items-center gap-2 bg-brand-accent px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider mb-6 text-brand-primary">
              <span className="text-lg">✶</span> NABH Accredited
            </div>
            <h2 className="font-primary text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Expert care with <br className="hidden md:block" /> a mother&apos;s
              heart.
            </h2>
            <p className="text-base md:text-lg text-text-secondary mb-8 leading-relaxed">
              At AuraCare Maternity, we believe that childbirth is a
              life-changing event that deserves more than just medical
              precision—it deserves empathy, patience, and celebration.
            </p>
            <button className="group relative bg-brand-primary p-[2px] rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 inline-flex">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-transparent flex items-center gap-3 pl-8 pr-1.5 py-2.5">
                <span className="relative z-10 text-white text-base font-medium">
                  Explore Our Story
                </span>
                <div className="relative z-10 bg-white text-brand-primary w-9 h-9 rounded-full flex items-center justify-center">
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </button>
          </div>

          {/* Right Image Grid */}
          <div className="relative" data-animation-on-scroll="">
            <div className="bg-brand-accent rounded-[24px] md:rounded-[32px] p-4 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 md:p-4 z-10">
                <div className="border border-brand-primary/20 rounded-full px-3 py-1 text-[8px] md:text-[10px] font-bold uppercase bg-white/50 backdrop-blur-md text-brand-primary tracking-wider">
                  Luxury LDRP
                </div>
              </div>
              <div className="absolute top-0 left-0 p-3 md:p-4 z-10">
                <div className="border border-brand-primary/20 rounded-full px-3 py-1 text-[8px] md:text-[10px] font-bold uppercase bg-white/50 backdrop-blur-md text-brand-primary tracking-wider">
                  24/7 NICU
                </div>
              </div>
              <img
                src="https://images.pexels.com/photos/29334645/pexels-photo-29334645.png?w=1200&h=1200&fit=crop"
                alt="Modern AuraCare Maternity Facility"
                className="w-full h-auto object-cover rounded-xl shadow-2xl"
              />
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-3 gap-3 md:gap-4 mt-6">
              {[
                "https://images.pexels.com/photos/12251080/pexels-photo-12251080.jpeg?w=400&h=400&fit=crop",
                "https://images.pexels.com/photos/8436729/pexels-photo-8436729.jpeg?w=400&h=400&fit=crop",
                "https://images.pexels.com/photos/9951403/pexels-photo-9951403.jpeg?w=400&h=400&fit=crop",
              ].map((src, i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden h-20 md:h-24 border border-brand-primary/10"
                >
                  <img
                    src={src}
                    className="w-full h-full object-cover"
                    alt="Facility thumbnail"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
