"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const PLANS = {
  premium: {
    key: "premium",
    name: "Royal Maternity",
    desc: "Painless birthing in a luxury suite.",
    price: "₹1,25,000",
    title: "Royal Maternity Benefits",
    ctaText: "Inquire Royal Suite",
    features: [
      "Luxury Presidential Suite",
      "Painless Birthing Option",
      "Father-to-be Program",
      "Massage Sessions",
      "Maternity Photo Session",
      "NICU Support Coverage",
    ],
  },
  standard: {
    key: "standard",
    name: "Blissful Delivery",
    desc: "The gold standard for normal delivery.",
    price: "₹75,000",
    title: "Blissful Delivery Benefits",
    ctaText: "Book Blissful Package",
    features: [
      "Normal Delivery Fee",
      "Private LDRP Suite (2 Days)",
      "Pediatrician Checkup",
      "Lactation Support",
      "Postnatal Care",
      "Baby's 1st Vaccination",
    ],
  },
  starter: {
    key: "starter",
    name: "Prenatal Essential",
    desc: "Comprehensive care through 9 months.",
    price: "₹15,000",
    title: "Prenatal Essential Benefits",
    ctaText: "Book Essential Care",
    features: [
      "9 Doctor Consultations",
      "Basic Lab Tests",
      "Diet Consultation",
      "Yoga Sessions",
      "24/7 Nurse Helpline",
      "1st Trimester Screening",
    ],
  },
};

const PLAN_ORDER = ["premium", "standard", "starter"] as const;

export default function Pricing() {
  const [active, setActive] = useState<string>("standard");
  const activePlan = PLANS[active as keyof typeof PLANS];

  return (
    <section id="packages" className="py-16 md:py-24 px-6 bg-neutral-background overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Header */}
        <div
          className="flex flex-col items-center gap-3 mb-10 text-center max-w-[800px]"
          data-animation-on-scroll=""
        >
          <div className="inline-flex items-center justify-center px-4 py-1.5 bg-neutral-surface border border-border-primary rounded-full">
            <span className="text-xs font-semibold text-brand-primary tracking-tight uppercase">
              Flexible Options
            </span>
          </div>
          <h2 className="font-primary text-3xl md:text-5xl text-text-primary leading-tight">
            Birthing Bundles & Packages
          </h2>
          <p className="text-base md:text-lg text-text-secondary max-w-[500px] leading-relaxed">
            Choose a curated healthcare journey that fits your medical needs and
            comfort preferences.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch justify-center gap-6 w-full">
          {/* Left — Feature Details */}
          <div
            className="flex-1 flex flex-col justify-between p-6 md:p-8 border border-border-primary rounded-[24px] md:rounded-[32px] bg-neutral-surface min-h-[400px]"
            data-animation-on-scroll=""
          >
            <div className="w-full mb-8">
              <h3 className="font-primary text-2xl font-semibold mb-6 text-brand-primary">
                {activePlan.title}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activePlan.features.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <Check className="w-5 h-5 mt-0.5 text-brand-primary shrink-0" />
                    <span className="text-sm text-text-secondary leading-tight">
                      {f}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <a
              href="#contact"
              className="group relative bg-brand-primary p-[2px] rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 w-full"
            >
              <div className="relative w-full h-full rounded-full overflow-hidden bg-transparent flex items-center justify-center gap-3 py-4">
                <span className="relative z-10 text-white text-base font-medium">
                  {activePlan.ctaText}
                </span>
                <div className="relative z-10 bg-white text-brand-primary w-9 h-9 rounded-full flex items-center justify-center ml-2">
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </a>
          </div>

          {/* Right — Plan Selector */}
          <div className="flex-[1.1] flex flex-col gap-4">
            {PLAN_ORDER.map((key) => {
              const plan = PLANS[key];
              const isActive = active === key;
              return (
                <div
                  key={key}
                  onClick={() => setActive(key)}
                  className={`group relative rounded-[20px] md:rounded-[24px] p-5 md:p-6 flex items-center justify-between cursor-pointer transition-all ${
                    isActive
                      ? "bg-white border-2 border-brand-primary shadow-badge"
                      : "bg-white border border-border-primary hover:bg-neutral-surface/50"
                  }`}
                  data-animation-on-scroll=""
                >
                  <div className="flex items-center gap-4 md:gap-5 pointer-events-none">
                    <div
                      className={`w-6 h-6 md:w-7 md:h-7 rounded-full flex items-center justify-center transition-all ${
                        isActive
                          ? "border-2 border-brand-primary"
                          : "border border-border-primary"
                      }`}
                    >
                      <div
                        className={`w-2.5 h-2.5 rounded-full bg-brand-primary ${
                          isActive ? "" : "hidden"
                        }`}
                      />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <h4 className="text-lg md:text-xl font-semibold text-text-primary font-primary">
                        {plan.name}
                      </h4>
                      <p className="text-xs md:text-sm text-text-secondary">
                        {plan.desc}
                      </p>
                    </div>
                  </div>
                  <div className="text-lg md:text-xl font-bold text-brand-primary">
                    {plan.price}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
