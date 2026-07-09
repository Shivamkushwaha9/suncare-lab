'use client';

import Image from 'next/image';
import ScrollReveal from '@/components/ScrollReveal';

export default function AboutPage() {
  return (
    <div style={{ background: 'var(--bg)', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Page Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="badge badge-primary">Our Story</span>
          <h1 className="heading-font" style={{ fontSize: '2.5rem', color: 'var(--text)', marginTop: '8px' }}>
            About Suncare Laboratory
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px', maxWidth: '600px', marginInline: 'auto' }}>
            Learn about our dedication to accuracy, reliability, and trusted diagnostics in Thane West.
          </p>
        </div>

        {/* Content Section */}
        <div className="responsive-grid-2" style={{
          background: '#fff',
          padding: '40px 24px',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-sm)',
          alignItems: 'center'
        }}>
          
          <ScrollReveal direction="left">
            <div style={{ position: 'relative', height: '380px', width: '100%', borderRadius: '12px', overflow: 'hidden' }}>
              <Image
                src="/about-lab.png"
                alt="Inside Suncare Laboratory Center"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h2 className="heading-font" style={{ fontSize: '1.8rem', color: 'var(--text)', lineHeight: 1.25 }}>
                Accurate • Reliable • Trusted Diagnostics
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Suncare Laboratory is established with the single-minded focus of providing top-notch diagnostics and laboratory services in Thane West, Mumbai. Our diagnostics services follow stringent NABL standards to deliver highly accurate reports when test results demand accuracy.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Equipped with advanced automated instruments, centrifuges, and analyzers, our facility is led by certified, experienced pathologists. We are dedicated to maintaining strict quality assurance for every sample we extract, handle, and evaluate.
              </p>
              
              <div style={{ borderLeft: '4px solid var(--accent)', paddingLeft: '16px', margin: '8px 0' }}>
                <strong style={{ fontStyle: 'italic', color: 'var(--text)', display: 'block', fontSize: '0.95rem' }}>
                  "When Test Results Demand Accuracy, Thane West Chooses Suncare Laboratory."
                </strong>
              </div>

              <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
                <div>
                  <h4 style={{ fontWeight: 700, color: 'var(--primary)' }}>NABL-Accredited</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Strict standards</span>
                </div>
                <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: '16px' }}>
                  <h4 style={{ fontWeight: 700, color: 'var(--primary)' }}>Experienced Pathologists</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Expert diagnostics</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Core Values Section */}
        <section style={{ marginTop: '60px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 className="heading-font" style={{ fontSize: '1.8rem' }}>Our Core Values</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px'
          }}>
            <div className="card" style={{ textAlign: 'center', padding: '32px' }}>
              <span style={{ fontSize: '3rem' }}>🎯</span>
              <h3 className="heading-font" style={{ marginTop: '12px', fontSize: '1.25rem' }}>Uncompromised Accuracy</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px', lineHeight: 1.6 }}>
                Every report goes through multi-level validation checks. We understand that diagnostic accuracy dictates patient care decisions.
              </p>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '32px' }}>
              <span style={{ fontSize: '3rem' }}>🤝</span>
              <h3 className="heading-font" style={{ marginTop: '12px', fontSize: '1.25rem' }}>Extreme Reliability</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px', lineHeight: 1.6 }}>
                Consistently providing prompt diagnostic services. Count on us for timely home collections and report deliveries.
              </p>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '32px' }}>
              <span style={{ fontSize: '3rem' }}>💖</span>
              <h3 className="heading-font" style={{ marginTop: '12px', fontSize: '1.25rem' }}>Patient-First Care</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px', lineHeight: 1.6 }}>
                We design our services to be convenient and affordable, such as offering free home visits and special senior citizen discounts.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
