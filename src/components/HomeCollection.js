'use client';

import Image from 'next/image';

export default function HomeCollection() {
  return (
    <section className="section" style={{ background: '#fff', overflow: 'hidden' }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '48px',
        alignItems: 'center'
      }}>
        {/* Image side */}
        <div style={{
          position: 'relative',
          height: '350px',
          width: '100%',
          borderRadius: '16px',
          overflow: 'hidden'
        }}>
          <Image
            src="/home-collection.png"
            alt="Free Home Blood Sample Collection Suncare Laboratory"
            fill
            style={{ objectFit: 'contain' }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Text side */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <span className="badge badge-primary" style={{ alignSelf: 'flex-start' }}>Free Service</span>
          <h2 className="heading-font" style={{ fontSize: '2.25rem', color: 'var(--text)', lineHeight: 1.2 }}>
            Free Home Sample Collection Available
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            Avoid long queues and save time! Our trained, certified, and friendly healthcare professionals will visit your home or office in Thane West to collect samples in a sterile, safe, and hygienic manner.
          </p>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            margin: '8px 0 16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem' }}>
              <span style={{ color: 'var(--success)' }}>✓</span>
              <span>100% Sterile & Safe Sample Collection kits</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem' }}>
              <span style={{ color: 'var(--success)' }}>✓</span>
              <span>Trained Phlebotomists for painless blood extraction</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem' }}>
              <span style={{ color: 'var(--success)' }}>✓</span>
              <span>Cold chain storage maintenance for sample integrity</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
            <a href="tel:7021232009" className="btn btn-primary btn-pill">
              📞 Call to Book: 7021232009
            </a>
            <a href="https://wa.me/917021232009?text=I%20want%20to%20book%20a%20home%20collection" target="_blank" rel="noopener noreferrer" className="btn btn-success btn-pill">
              💬 Book via WhatsApp
            </a>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 768px) {
          .section {
            padding: 40px 0 !important;
          }
          .container {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          div[style*="height: 350px"] {
            height: 250px !important;
          }
        }
      `}</style>
    </section>
  );
}
