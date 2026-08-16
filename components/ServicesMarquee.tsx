import { Clock, Star, Pill, Microscope, Ambulance, Droplets } from "lucide-react";

const ITEMS = [
  { icon: Clock, label: "24/7 Emergency Care" },
  { icon: Star, label: "Level III NICU" },
  { icon: Pill, label: "In-house Pharmacy" },
  { icon: Microscope, label: "Advanced Pathology" },
  { icon: Ambulance, label: "Critical Care Ambulance" },
  { icon: Droplets, label: "24/7 Blood Bank" },
];

export default function ServicesMarquee() {
  return (
    <div className="w-full py-6 md:py-8 bg-brand-primary overflow-hidden">
      <div className="animate-marquee items-center gap-8 md:gap-12 text-white/90 font-medium tracking-widest text-[10px] md:text-base uppercase">
        {[...ITEMS, ...ITEMS].map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="flex items-center gap-4 shrink-0">
              <Icon className="w-4 h-4 md:w-5 md:h-5" />
              {item.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
