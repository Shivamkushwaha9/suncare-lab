'use client';

import { useEffect, useState, useRef } from 'react';

export default function CounterSection() {
  const [counts, setCounts] = useState({ tests: 0, patients: 0, discount: 0 });
  const sectionRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          
          // Animate counters
          const duration = 2000; // 2 seconds
          const steps = 50;
          const interval = duration / steps;
          
          let step = 0;
          const timer = setInterval(() => {
            step++;
            setCounts({
              tests: Math.min(Math.round((10 / steps) * step), 10),
              patients: Math.min(Math.round((5000 / steps) * step), 5000),
              discount: Math.min(Math.round((15 / steps) * step), 15),
            });
            
            if (step >= steps) {
              clearInterval(timer);
            }
          }, interval);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-12 md:py-16 bg-gradient-to-r from-primary to-primary-dark text-white text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-16">
        {/* Counter 1 */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-5xl">🔬</span>
          <span className="font-heading font-extrabold text-3xl md:text-4xl">{counts.tests}+</span>
          <strong className="text-xs md:text-sm uppercase tracking-wider text-white/90">
            Comprehensive Tests
          </strong>
          <p className="text-xs text-white/70">From CBC to Advanced profiles</p>
        </div>

        {/* Counter 2 */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-5xl">👥</span>
          <span className="font-heading font-extrabold text-3xl md:text-4xl">{counts.patients}+</span>
          <strong className="text-xs md:text-sm uppercase tracking-wider text-white/90">
            Happy Patients
          </strong>
          <p className="text-xs text-white/70">Accurate testing, trusted reports</p>
        </div>

        {/* Counter 3 */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-5xl">👴</span>
          <span className="font-heading font-extrabold text-3xl md:text-4xl">{counts.discount}%</span>
          <strong className="text-xs md:text-sm uppercase tracking-wider text-white/90">
            Senior Citizen Off
          </strong>
          <p className="text-xs text-white/70">Discount on all tests & packages</p>
        </div>
      </div>
    </section>
  );
}
