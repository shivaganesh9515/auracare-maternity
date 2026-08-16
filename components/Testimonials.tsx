"use client";

const TESTIMONIALS = [
  {
    image: "https://images.pexels.com/photos/34045803/pexels-photo-34045803.jpeg?w=600&h=800&fit=crop",
    name: "Neha Sharma",
    role: "First-time Mother",
    title: "Safe & Gentle Delivery",
    quote:
      "\u201CThe doctors here were so patient. I wanted a natural birth and they supported me every second of the way.\u201D",
    reverse: false,
  },
  {
    image: "https://images.pexels.com/photos/11517554/pexels-photo-11517554.jpeg?w=600&h=800&fit=crop",
    name: "Priya Varma",
    role: "Mother of Twins",
    title: "Excellent NICU Care",
    quote:
      "\u201COur twins needed extra care. The NICU team was incredible, keeping us informed and comfortable.\u201D",
    reverse: true,
  },
  {
    image: "https://images.pexels.com/photos/7993389/pexels-photo-7993389.jpeg?w=600&h=800&fit=crop",
    name: "Ananya Rao",
    role: "IVF Success Story",
    title: "Our Miracle Journey",
    quote:
      "\u201CAfter years of searching, the fertility specialists here gave us the hope and results we prayed for.\u201D",
    reverse: false,
  },
  {
    image: "https://images.pexels.com/photos/7155538/pexels-photo-7155538.jpeg?w=600&h=800&fit=crop",
    name: "Meera Iyer",
    role: "Yoga Practitioner",
    title: "Wellness & Yoga",
    quote:
      "\u201CThe prenatal classes were a lifesaver. I felt physically fit and mentally calm until the very last day.\u201D",
    reverse: true,
  },
  {
    image: "https://images.pexels.com/photos/33932465/pexels-photo-33932465.jpeg?w=600&h=800&fit=crop",
    name: "Sanya Gupta",
    role: "Luxury Suite Guest",
    title: "Home Away from Home",
    quote:
      "\u201CThe LDRP suites are beautiful. It didn't feel like a hospital; it felt like a five-star stay for me and my baby.\u201D",
    reverse: false,
  },
  {
    image: "https://images.pexels.com/photos/19550814/pexels-photo-19550814.jpeg?w=600&h=800&fit=crop",
    name: "Kavita Reddy",
    role: "New Mother",
    title: "Exceptional Pediatrics",
    quote:
      "\u201CThe post-birth care for my baby was seamless. The pediatricians here are truly the best in the field.\u201D",
    reverse: true,
  },
];

function TestimonialCard({
  image,
  name,
  role,
  title,
  quote,
  reverse,
}: {
  image: string;
  name: string;
  role: string;
  title: string;
  quote: string;
  reverse: boolean;
}) {
  return (
    <div className="flex flex-col gap-4" data-animation-on-scroll="">
      {reverse ? (
        <>
          <div className="bg-neutral-surface rounded-[20px] p-5 md:p-6 flex flex-col justify-between border border-black/5 order-2 md:order-1 flex-grow">
            <h5 className="text-base md:text-lg font-semibold text-brand-primary mb-2">
              {title}
            </h5>
            <p className="text-xs md:text-sm leading-relaxed text-text-secondary italic">
              {quote}
            </p>
          </div>
          <div className="relative h-[220px] md:h-[260px] rounded-[20px] overflow-hidden group shadow-card order-1 md:order-2">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-0 w-[85%] bg-brand-primary rounded-r-[15px] p-3 flex flex-col justify-center gap-0.5 z-10">
              <p className="text-sm md:text-base leading-snug text-white font-medium">
                {name}
              </p>
              <p className="text-[9px] leading-none text-brand-accent font-instrument opacity-90 uppercase tracking-wider">
                {role}
              </p>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="relative h-[220px] md:h-[260px] rounded-[20px] overflow-hidden group shadow-card">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-0 w-[85%] bg-brand-primary rounded-r-[15px] p-3 flex flex-col justify-center gap-0.5 z-10">
              <p className="text-sm md:text-base leading-snug text-white font-medium">
                {name}
              </p>
              <p className="text-[9px] leading-none text-brand-accent font-instrument opacity-90 uppercase tracking-wider">
                {role}
              </p>
            </div>
          </div>
          <div className="bg-neutral-surface rounded-[20px] p-5 md:p-6 flex flex-col justify-between border border-black/5 flex-grow">
            <h5 className="text-base md:text-lg font-semibold text-brand-primary mb-2">
              {title}
            </h5>
            <p className="text-xs md:text-sm leading-relaxed text-text-secondary italic">
              {quote}
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials-section" className="py-20 px-6 max-w-6xl mx-auto overflow-hidden md:overflow-visible">
      <div
        className="flex flex-col items-center text-center gap-6 max-w-[800px] mx-auto mb-16"
        data-animation-on-scroll=""
      >
        <span className="px-4 py-1.5 bg-brand-accent text-brand-primary rounded-full text-sm font-semibold tracking-wide uppercase">
          Patient Success
        </span>
        <h2 className="font-poppins text-3xl md:text-5xl font-semibold leading-tight tracking-tight text-brand-primary capitalize">
          Beautiful beginnings for <br className="hidden md:block" /> over 15,000
          families
        </h2>
        <p className="text-base md:text-xl leading-relaxed text-text-secondary">
          Read how our expert medical team and compassionate environment made
          the birthing journey unforgettable for these mothers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard key={i} {...t} />
        ))}
      </div>
    </section>
  );
}
