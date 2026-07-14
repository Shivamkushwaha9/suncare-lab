'use client';

import Image from 'next/image';

export default function HomeCollection() {
  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-16">
          {/* Image side (stacks first on mobile) */}
          <div className="relative h-64 sm:h-80 md:h-[380px] w-full rounded-custom-lg overflow-hidden order-1 md:order-none">
            <Image
              src="/home-collection.png"
              alt="Free Home Blood Sample Collection Suncare Laboratory"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Text side */}
          <div className="flex flex-col gap-4">
            <span className="self-start inline-flex items-center justify-center px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-primary-light text-primary tracking-wide">
              Free Service
            </span>
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-gray-800 leading-tight">
              Free Home Sample Collection
            </h2>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed">
              Avoid long queues and save time! Our trained, certified, and friendly healthcare professionals will visit your home or office in Thane West to collect samples in a sterile, safe, and hygienic manner.
            </p>
            <div className="flex flex-col gap-3 my-2 text-xs md:text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <span className="text-success font-bold text-base">✓</span>
                <span>100% Sterile & Safe Sample Collection kits</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-success font-bold text-base">✓</span>
                <span>Trained Phlebotomists for painless blood extraction</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-success font-bold text-base">✓</span>
                <span>Cold chain storage maintenance for sample integrity</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 mt-2">
              <a 
                href="tel:7021232009" 
                className="inline-flex items-center justify-center px-6 py-3 font-semibold text-white bg-primary hover:bg-primary-dark hover:shadow-lg rounded-full transition-all text-xs md:text-sm shadow-sm"
              >
                📞 Call to Book: 7021232009
              </a>
              <a 
                href="https://wa.me/917021232009?text=I%20want%20to%20book%20a%20home%20collection" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center justify-center px-6 py-3 font-semibold text-white bg-success hover:bg-[#007f3d] hover:shadow-lg rounded-full transition-all text-xs md:text-sm shadow-sm"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
