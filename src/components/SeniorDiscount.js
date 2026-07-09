'use client';

export default function SeniorDiscount() {
  return (
    <section className="section" style={{
      background: 'linear-gradient(135deg, #FFF8E1 0%, #FFF3E0 100%)',
      borderTop: '1px solid #FFE082',
      borderBottom: '1px solid #FFE082'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '40px',
        flexWrap: 'wrap'
      }}>
        <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span className="badge badge-accent" style={{ alignSelf: 'flex-start' }}>Special Care</span>
          <h2 className="heading-font" style={{ fontSize: '2rem', color: '#5D4037' }}>
            15% Discount For Senior Citizens
          </h2>
          <p style={{ color: '#795548', fontSize: '1rem', lineHeight: 1.6 }}>
            At Suncare Laboratory, we respect and care for our elders. We offer a flat 15% discount on all comprehensive blood tests and wellness packages for senior citizens (aged 60 and above).
          </p>
          <p style={{ color: '#795548', fontSize: '0.85rem', fontStyle: 'italic' }}>
            *Simply check the "Senior Citizen" box during booking, or present a valid age proof (Aadhaar Card/PAN Card) during sample collection to avail the discount.
          </p>
        </div>

        <div style={{
          background: 'var(--accent)',
          color: '#fff',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-lg)',
          border: '6px solid #fff',
          margin: '0 auto',
          animation: 'float 3s infinite ease-in-out'
        }}>
          <span style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1 }}>15%</span>
          <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>
            Discount
          </strong>
          <span style={{ fontSize: '0.7rem', marginTop: '2px', opacity: 0.9 }}>On All Tests</span>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </section>
  );
}
