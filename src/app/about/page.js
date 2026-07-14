'use client';

import Image from 'next/image';
import ScrollReveal from '@/components/ScrollReveal';

export default function AboutPage() {
  return (
    <div className="bg-customBg min-h-[80vh] py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center mb-8 md:mb-12">
          <span className="inline-flex items-center justify-center px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-primary-light text-primary tracking-wide">
            Our Story
          </span>
          <h1 className="font-heading font-extrabold text-2xl md:text-4xl text-gray-800 mt-2">
            About Suncare Laboratory
          </h1>
          <p className="text-gray-500 text-sm md:text-base mt-2.5 max-w-xl mx-auto">
            Learn about our dedication to accuracy, reliability, and trusted diagnostics in Thane West.
          </p>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 bg-white p-6 md:p-10 rounded-custom-lg shadow-sm border border-gray-100">
          
          <ScrollReveal direction="left">
            <div className="relative h-64 sm:h-[350px] w-full rounded-custom overflow-hidden shadow-sm">
              <Image
                src="/about-lab.png"
                alt="Inside Suncare Laboratory Center"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="flex flex-col gap-4 text-left">
              <h2 className="font-heading font-extrabold text-xl md:text-2xl text-gray-800 leading-snug">
                Accurate • Reliable • Trusted Diagnostics
              </h2>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                Suncare Laboratory is established with the single-minded focus of providing top-notch diagnostics and laboratory services in Thane West, Mumbai. Our diagnostics services follow stringent NABL standards to deliver highly accurate reports when test results demand accuracy.
              </p>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                Equipped with advanced automated instruments, centrifuges, and analyzers, our facility is led by certified, experienced pathologists. We are dedicated to maintaining strict quality assurance for every sample we extract, handle, and evaluate.
              </p>
              
              <div className="border-l-4 border-accent pl-4 my-2">
                <strong className="italic text-gray-700 block text-xs md:text-sm">
                  "When Test Results Demand Accuracy, Thane West Chooses Suncare Laboratory."
                </strong>
              </div>

              <div className="flex gap-6 mt-2 pt-2 border-t border-gray-100">
                <div>
                  <h4 className="font-bold text-primary text-sm md:text-base">NABL-Accredited</h4>
                  <span className="text-[11px] text-gray-400">Strict diagnostic standards</span>
                </div>
                <div className="border-l border-gray-250 pl-6">
                  <h4 className="font-bold text-primary text-sm md:text-base">Experienced Team</h4>
                  <span className="text-[11px] text-gray-400">Expert pathologist review</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Core Values Section */}
        <section className="mt-12 md:mt-16">
          <div className="text-center mb-8">
            <h2 className="font-heading font-extrabold text-xl md:text-2xl text-gray-800">Our Core Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-100 rounded-custom-lg p-6 md:p-8 flex flex-col items-center text-center gap-3 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-5xl">🎯</span>
              <h3 className="font-heading font-bold text-gray-800 text-lg">Uncompromised Accuracy</h3>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                Every report goes through multi-level validation checks. We understand that diagnostic accuracy dictates patient care decisions.
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-custom-lg p-6 md:p-8 flex flex-col items-center text-center gap-3 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-5xl">🤝</span>
              <h3 className="font-heading font-bold text-gray-800 text-lg">Extreme Reliability</h3>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                Consistently providing prompt diagnostic services. Count on us for timely home collections and report deliveries.
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-custom-lg p-6 md:p-8 flex flex-col items-center text-center gap-3 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-5xl">💖</span>
              <h3 className="font-heading font-bold text-gray-800 text-lg">Patient-First Care</h3>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                We design our services to be convenient and affordable, such as offering free home visits and special senior citizen discounts.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
