"use client";

const STEPS = [
  {
    step: "Step 01: Prenatal Planning",
    title: "A Foundation of Care",
    description:
      "Our journey begins with personalized health screenings and nutrition planning. We ensure you're physically and emotionally prepared for the transformative months ahead.",
    image: "https://images.pexels.com/photos/9951403/pexels-photo-9951403.jpeg?w=800&h=800&fit=crop",
    alt: "Prenatal Planning Consultation",
  },
  {
    step: "Step 02: Wellness Sessions",
    title: "Nurturing Body & Mind",
    description:
      "From antenatal yoga to Lamaze classes, our experts guide you through physical exercises and breathing techniques designed for a smooth and natural delivery.",
    image: "https://images.pexels.com/photos/8436769/pexels-photo-8436769.jpeg?w=800&h=800&fit=crop",
    alt: "Prenatal Wellness Yoga Sessions",
  },
  {
    step: "Step 03: Luxury Birthing",
    title: "Excellence in Delivery",
    description:
      "Experience the miracle of birth in our luxury LDRP suites. Surrounded by clinical excellence and home-like comfort, your baby's first breath is celebrated with safety.",
    image: "https://images.pexels.com/photos/11517554/pexels-photo-11517554.jpeg?w=800&h=800&fit=crop",
    alt: "Luxury Birthing Suites",
  },
];

export default function PathToParenthood() {
  return (
    <section id="process" className="py-24 px-6 bg-neutral-background">
      <div className="max-w-[1120px] mx-auto flex flex-col gap-16">
        {/* Header */}
        <div
          className="flex flex-col items-center justify-center gap-5 text-center"
          data-animation-on-scroll=""
        >
          <div className="text-[12px] tracking-[1.6px] uppercase text-brand-primary font-bold">
            The Path to Parenthood
          </div>
          <h2 className="text-4xl md:text-[52px] font-primary font-medium leading-[1.2] tracking-tight text-text-primary">
            Empowering families with
            <br />
            expert medical guidance
          </h2>
        </div>

        {/* Sticky Cards */}
        <div className="flex flex-col gap-10 relative">
          {STEPS.map((step, i) => (
            <div
              key={i}
              className={`sticky-card z-[${(i + 1) * 10}] w-full min-h-[460px] bg-neutral-surface border border-brand-primary/10 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-10 md:gap-[50px] overflow-hidden ${
                i === 0
                  ? "shadow-sm"
                  : i === 1
                  ? "shadow-md"
                  : "shadow-lg"
              }`}
            >
              <div
                className="relative z-10 flex-1 flex flex-col items-start gap-5 animate-left-hidden"
                data-animation-on-scroll=""
              >
                <div className="text-[12px] tracking-[1.6px] uppercase text-brand-primary font-bold">
                  {step.step}
                </div>
                <h3 className="text-3xl md:text-[40px] font-primary font-medium leading-[1] tracking-tight text-text-primary">
                  {step.title}
                </h3>
                <p className="text-[16px] leading-[1.6] text-text-secondary max-w-md">
                  {step.description}
                </p>
              </div>
              <div
                className="relative z-10 flex-1 w-full h-[300px] md:h-[380px] animate-right-hidden"
                data-animation-on-scroll=""
              >
                <img
                  src={step.image}
                  alt={step.alt}
                  className="w-full h-full object-cover rounded-xl shadow-md"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
