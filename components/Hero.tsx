"use client";

import { ArrowRight, Play } from "lucide-react";

const MARQUEE_CARDS = [
  {
    image: "https://images.pexels.com/photos/28212111/pexels-photo-28212111.jpeg?w=800&h=1000&fit=crop",
    title: "Luxury Delivery Suites",
    desc: "LDRP rooms for a comfortable stay",
    link: "Explore Rooms",
  },
  {
    image: "https://images.pexels.com/photos/9344644/pexels-photo-9344644.jpeg?w=800&h=1000&fit=crop",
    title: "Advanced Level III NICU",
    desc: "24x7 Critical Neonatal Support",
    link: "Learn More",
  },
  {
    image: "https://images.pexels.com/photos/7055678/pexels-photo-7055678.jpeg?w=800&h=1000&fit=crop",
    title: "Prenatal Wellness",
    desc: "Yoga, Diet & Lamaze classes",
    link: "Join Class",
  },
  {
    image: "https://images.pexels.com/photos/8539079/pexels-photo-8539079.jpeg?w=800&h=1000&fit=crop",
    title: "Fertility & IVF",
    desc: "High success rates in conception",
    link: "View Stories",
  },
];

function PillButton({ children, href, icon }: { children: React.ReactNode; href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      className="w-full sm:w-auto group relative bg-brand-primary p-[2px] rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
    >
      <div className="relative w-full h-full rounded-full overflow-hidden bg-transparent flex items-center justify-center gap-3 px-8 py-3">
        <span className="relative z-10 text-white text-base font-medium">
          {children}
        </span>
        <div className="relative z-10 bg-white text-brand-primary w-8 h-8 rounded-full flex items-center justify-center">
          {icon}
        </div>
      </div>
    </a>
  );
}

function MarqueeCard({
  image,
  title,
  desc,
  link,
}: {
  image: string;
  title: string;
  desc: string;
  link: string;
}) {
  return (
    <div className="w-[300px] md:w-[370px] h-[400px] md:h-[450px] shrink-0 rounded-[20px] relative overflow-hidden group">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end h-full">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl flex flex-col gap-3">
          <h3 className="text-white font-medium text-lg">{title}</h3>
          <p className="text-white/80 text-sm">{desc}</p>
          <a
            href="#"
            className="group/link relative bg-white/20 p-[1px] rounded-full transition-all duration-300 hover:bg-white text-center py-2"
          >
            <span className="relative z-10 text-white group-hover/link:text-brand-primary text-xs font-medium">
              {link}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="pt-32 md:pt-48 pb-16 px-6 relative overflow-hidden flex flex-col items-center text-center">
      <div className="max-w-3xl mx-auto flex flex-col items-center gap-8 z-10 animate-slide-from-top">
        {/* Trust Badge */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-center -space-x-3">
            {[
              "https://images.pexels.com/photos/34045803/pexels-photo-34045803.jpeg?w=100&h=100&fit=crop",
              "https://images.pexels.com/photos/30587093/pexels-photo-30587093.jpeg?w=100&h=100&fit=crop",
              "https://images.pexels.com/photos/11517554/pexels-photo-11517554.jpeg?w=100&h=100&fit=crop",
              "https://images.pexels.com/photos/9479709/pexels-photo-9479709.jpeg?w=100&h=100&fit=crop",
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                className={`w-10 h-10 rounded-lg object-cover border-2 border-neutral-background transform ${
                  i % 2 === 0 ? "-rotate-6" : "rotate-6"
                } ${i === 2 ? "z-20" : i === 3 ? "z-30" : i === 1 ? "z-10" : ""}`}
                alt="Patient avatar"
              />
            ))}
          </div>
          <p className="text-sm text-text-secondary font-medium tracking-wide">
            Bringing over <span className="text-text-primary font-semibold">15,000+</span> babies into the world safely
          </p>
        </div>

        {/* Headline */}
        <h1 className="font-primary text-4xl md:text-6xl lg:text-[68px] leading-tight tracking-tight text-text-primary max-w-4xl">
          Nurturing every step <br className="hidden md:block" /> of your motherhood
        </h1>
        <p className="text-base md:text-lg text-text-secondary max-w-2xl leading-relaxed">
          From prenatal planning to pediatric excellence, AuraCare provides a
          safe, warm, and expert environment for you and your little one.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2 w-full sm:w-auto">
          <PillButton href="#contact" icon={<ArrowRight className="w-3 h-3" />}>
            Book a Consultation
          </PillButton>
          <PillButton href="#about" icon={<Play className="w-3 h-3" />}>
            Take a Virtual Tour
          </PillButton>
        </div>
      </div>

      {/* Image Marquee */}
      <div className="w-full mt-16 overflow-hidden" data-animation-on-scroll="">
        <div className="animate-marquee gap-6 pr-6">
          {MARQUEE_CARDS.map((card, i) => (
            <MarqueeCard key={i} {...card} />
          ))}
          {MARQUEE_CARDS.map((card, i) => (
            <MarqueeCard key={`dup-${i}`} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
