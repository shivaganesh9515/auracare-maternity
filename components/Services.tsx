"use client";

import { Baby, Stethoscope, Microscope } from "lucide-react";

const SERVICES = [
  {
    icon: Baby,
    title: "Obstetrics Care",
    description:
      "Personalized care throughout pregnancy, labor, and delivery with a focus on natural birthing experiences and total clinical safety.",
    image: "https://images.pexels.com/photos/28212111/pexels-photo-28212111.jpeg?w=800&h=1000&fit=crop",
    alt: "Obstetrics Care",
  },
  {
    icon: Stethoscope,
    title: "Neonatal Unit",
    description:
      "State-of-the-art Level III NICU facilities managed by expert neonatologists, providing 24/7 advanced life support for newborns.",
    image: "https://images.pexels.com/photos/9344644/pexels-photo-9344644.jpeg?w=800&h=1000&fit=crop",
    alt: "Neonatal Unit",
  },
  {
    icon: Microscope,
    title: "Fertility Center",
    description:
      "Advanced reproductive technologies including IVF and IUI with high success rates, helping you achieve your dreams of parenthood.",
    image: "https://images.pexels.com/photos/8539079/pexels-photo-8539079.jpeg?w=800&h=1000&fit=crop",
    alt: "Fertility Center",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 px-6 relative bg-neutral-surface">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div
          className="flex flex-col items-center text-center gap-5 max-w-2xl mx-auto"
          data-animation-on-scroll=""
        >
          <span className="px-5 py-2 bg-white border border-border-primary rounded-lg text-brand-primary text-sm font-medium tracking-wide uppercase">
            Our Specializations
          </span>
          <h2 className="font-primary text-3xl md:text-5xl text-text-primary leading-tight">
            Comprehensive care for women and newborns
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="bg-white rounded-[32px] p-8 border border-border-primary shadow-card hover:shadow-card-active transition-all group flex flex-col h-full"
                data-animation-on-scroll=""
              >
                <div className="w-14 h-14 bg-brand-accent rounded-xl flex items-center justify-center text-brand-primary mb-8 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-primary text-2xl text-text-primary mb-4">
                  {s.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-8 flex-grow">
                  {s.description}
                </p>
                <div className="relative w-full h-48 rounded-2xl overflow-hidden mt-auto">
                  <img
                    src={s.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    alt={s.alt}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
