'use client';

import { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({ children, direction = 'up', delay = 0 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // triggers slightly before entering
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const getClassName = () => {
    let base = 'scroll-reveal';
    if (direction === 'left') base = 'scroll-reveal-left';
    if (direction === 'right') base = 'scroll-reveal-right';
    return `${base} ${isVisible ? 'revealed' : ''}`;
  };

  return (
    <div
      ref={ref}
      className={getClassName()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
