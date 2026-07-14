'use client';

export default function SeniorDiscount() {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-br from-[#FFF8E1] to-[#FFF3E0] border-t border-b border-[#FFE082]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">
        {/* Text Area */}
        <div className="flex-1 flex flex-col gap-4 text-left">
          <span className="self-start inline-flex items-center justify-center px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-accent-light text-accent-dark tracking-wide">
            Special Care
          </span>
          <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-[#5D4037]">
            15% Discount For Senior Citizens
          </h2>
          <p className="text-[#795548] text-sm md:text-base leading-relaxed">
            At Suncare Laboratory, we respect and care for our elders. We offer a flat 15% discount on all comprehensive blood tests and wellness packages for senior citizens (aged 60 and above).
          </p>
          <p className="text-[#8D6E63] text-xs font-medium italic">
            *Simply check the "Senior Citizen" box during booking, or present a valid age proof (Aadhaar Card/PAN Card) during sample collection to avail the discount.
          </p>
        </div>

        {/* Promo Floating Badge */}
        <div className="relative shrink-0 flex flex-col items-center justify-center bg-accent border-[6px] border-white text-white w-40 h-40 md:w-44 md:h-44 rounded-full shadow-lg hover:scale-105 transition-transform duration-300">
          <span className="font-heading font-extrabold text-3xl md:text-4xl leading-none">15%</span>
          <strong className="text-[10px] md:text-xs text-white uppercase tracking-wider font-extrabold mt-1">
            Discount
          </strong>
          <span className="text-[9px] md:text-[10px] text-white/90 font-semibold mt-0.5">On All Tests</span>
        </div>
      </div>
    </section>
  );
}
