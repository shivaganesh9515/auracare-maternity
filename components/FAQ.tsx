"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "Do you accept TPA and Insurance?",
    answer:
      "Yes, we have tie-ups with all major TPAs and health insurance providers. Our billing desk helps with smooth cashless processing for your delivery.",
  },
  {
    question: "What are the LDRP suites?",
    answer:
      "LDRP stands for Labor, Delivery, Recovery, and Postpartum. It means you stay in one luxury room for your entire birthing journey, ensuring maximum comfort and privacy.",
  },
  {
    question: "Is there a neonatologist available 24/7?",
    answer:
      "Yes, AuraCare has a dedicated Level III NICU with expert neonatologists and specialized nursing staff available on-site round the clock to handle any newborn emergencies immediately.",
  },
  {
    question: "Can my spouse stay with me in the room?",
    answer:
      "Absolutely. All our LDRP and luxury suites are designed to accommodate one companion comfortably. We believe in family-centered care and encourage your spouse's presence throughout the process.",
  },
];

export default function FAQ() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const toggle = (i: number) => {
    setActiveIdx(activeIdx === i ? null : i);
  };

  return (
    <section id="faq-section" className="w-full flex justify-center py-20 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-[416px_1fr] gap-12 items-start">
        {/* Left */}
        <div className="flex flex-col gap-8 md:gap-12" data-animation-on-scroll="">
          <div className="space-y-4 md:space-y-6 text-center lg:text-left">
            <h2 className="font-poppins text-3xl md:text-[40px] leading-[1.1] font-semibold text-brand-primary tracking-[-1px] md:tracking-[-2px] capitalize">
              Common questions <br /> about your journey
            </h2>
            <p className="text-base md:text-lg leading-[1.5] text-text-secondary">
              Can&apos;t find what you&apos;re looking for? Our care coordinators
              are available 24/7 to help you plan your visit.
            </p>
          </div>

          <div className="bg-neutral-surface p-6 md:p-8 rounded-[20px] flex flex-col gap-6 items-center lg:items-start border border-black/5 text-center lg:text-left">
            <MessageCircle className="w-8 h-8 text-brand-primary" />
            <div className="space-y-3">
              <h4 className="font-poppins text-xl md:text-2xl font-medium text-brand-primary">
                Still have questions?
              </h4>
              <p className="text-sm md:text-base text-text-secondary">
                Connect with our patient specialists for a personalized
                walkthrough.
              </p>
            </div>
            <a
              href="#contact"
              className="bg-brand-primary text-white px-8 py-3 md:py-4 rounded-full font-bold text-sm hover:scale-105 transition-transform shadow-sm"
            >
              Talk to an Expert
            </a>
          </div>
        </div>

        {/* Right — Accordion */}
        <div className="flex flex-col gap-4" data-animation-on-scroll="">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = activeIdx === i;
            return (
              <div
                key={i}
                onClick={() => toggle(i)}
                className={`bg-neutral-surface rounded-[15px] p-5 md:p-6 cursor-pointer border transition-all group ${
                  isOpen
                    ? "faq-item-active border-brand-primary/20"
                    : "border-transparent hover:border-brand-primary/20"
                }`}
              >
                <div className="flex items-center justify-between gap-4 text-left">
                  <h5 className="text-base md:text-lg font-medium text-brand-primary">
                    {item.question}
                  </h5>
                  <div className="shrink-0 w-6 h-6 bg-brand-primary rounded-sm flex items-center justify-center faq-icon-cross" />
                </div>
                <div
                  className="faq-content overflow-hidden transition-all duration-300 ease-in-out"
                  style={{ maxHeight: isOpen ? "200px" : "0" }}
                >
                  <p className="pt-4 text-sm md:text-base text-text-secondary leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
