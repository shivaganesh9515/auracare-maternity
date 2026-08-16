const PARTNERS = [
  "STAR HEALTH",
  "HDFC ERGO",
  "MAX BUPA",
  "NIVA BUPA",
  "ICICI LOMBARD",
  "CARE HEALTH",
];

export default function InsuranceMarquee() {
  return (
    <section className="py-10 md:py-12 bg-neutral-surface border-y border-border-primary overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-6">
        <p className="text-[10px] md:text-xs font-bold text-text-secondary uppercase tracking-[3px] text-center mb-6 md:mb-8">
          Cashless Insurance Partners
        </p>
      </div>
      <div className="animate-marquee-reverse items-center gap-12 md:gap-16 grayscale opacity-60">
        {[...PARTNERS, ...PARTNERS].map((p, i) => (
          <div
            key={i}
            className="text-lg md:text-xl font-bold font-primary text-brand-primary shrink-0"
          >
            {p}
          </div>
        ))}
      </div>
    </section>
  );
}
