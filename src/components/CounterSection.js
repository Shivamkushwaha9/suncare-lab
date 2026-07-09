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
    <section ref={sectionRef} className="section counter-section" style={{
      background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
      color: '#fff',
      textAlign: 'center'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '40px'
      }}>
        {/* Counter 1 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '3rem' }}>🔬</span>
          <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{counts.tests}+</span>
          <strong style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.9 }}>
            Comprehensive Tests
          </strong>
          <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>From CBC to Advanced profiles</p>
        </div>

        {/* Counter 2 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '3rem' }}>👥</span>
          <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{counts.patients}+</span>
          <strong style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.9 }}>
            Happy Patients
          </strong>
          <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>Accurate testing, trusted reports</p>
        </div>

        {/* Counter 3 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '3rem' }}>👵</span>
          <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{counts.discount}%</span>
          <strong style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.9 }}>
            Senior Citizen Off
          </strong>
          <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>Discount on all tests & packages</p>
        </div>
      </div>
    </section>
  );
}
