'use client';

import { packages } from '@/lib/data';
import PackageCard from '@/components/PackageCard';
import ScrollReveal from '@/components/ScrollReveal';

export default function PackagesPage() {
  const fullBodyPackage = packages.find((p) => p.id === 'full-body');

  return (
    <div style={{ background: 'var(--bg)', minHeight: '80vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Page Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="badge badge-accent">Wellness Bundles</span>
          <h1 className="heading-font" style={{ fontSize: '2.5rem', color: 'var(--text)', marginTop: '8px' }}>
            Comprehensive Health Packages
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px', maxWidth: '600px', marginInline: 'auto' }}>
            Get a full picture of your health. Our bundled packages offer complete assessments at highly discounted rates.
          </p>
        </div>

        {/* Featured Package */}
        {fullBodyPackage && (
          <ScrollReveal direction="up">
            <div style={{ maxWidth: '850px', margin: '0 auto 60px' }}>
              <PackageCard pkg={fullBodyPackage} featured={true} />
            </div>
          </ScrollReveal>
        )}

        {/* Package Preparation & Details */}
        <ScrollReveal>
          <div style={{
            background: '#fff',
            padding: '40px',
            borderRadius: '16px',
            boxShadow: 'var(--shadow-sm)',
            maxWidth: '850px',
            marginInline: 'auto'
          }}>
            <h2 className="heading-font" style={{ fontSize: '1.5rem', color: 'var(--text)', marginBottom: '20px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
              Frequently Asked Questions (FAQ) & Booking Info
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <h4 style={{ color: 'var(--primary-dark)', fontWeight: 600 }}>Why do I need 12 hours of fasting?</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '6px', lineHeight: 1.6 }}>
                  Many blood parameters (especially sugar and lipid/cholesterol levels) change after eating. Fasting for 12 hours ensures that the baseline level in the blood is stable and gives an accurate diagnostic reading of your health.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--primary-dark)', fontWeight: 600 }}>What is included in the Full Body Checkup?</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '6px', lineHeight: 1.6 }}>
                  This package includes a comprehensive assessment: CBC (blood count), LFT (liver health), KFT (kidney health), Lipid Profile (cholesterol levels), HbA1c (average sugar levels), Vitamin B12, Vitamin D3, Urine Routine, and Iron studies.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--primary-dark)', fontWeight: 600 }}>How will I receive my package reports?</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '6px', lineHeight: 1.6 }}>
                  Suncare Laboratory delivers secure digital reports via Email and WhatsApp within 24 hours of sample collection. Hard copies can be provided upon request at the laboratory center.
                </p>
              </div>

              <div style={{
                background: 'var(--primary-light)',
                border: '1px solid rgba(0, 86, 184, 0.15)',
                padding: '20px',
                borderRadius: '8px',
                marginTop: '12px'
              }}>
                <h4 style={{ color: 'var(--primary-dark)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>👴</span>
                  <span>Senior Citizen Discount Apply!</span>
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.5 }}>
                  Elders aged 60 and above receive a flat 15% discount on the Complete Full Body Checkup (Pay only <strong>₹1,530</strong> instead of ₹1,800). Tick the senior citizen checkbox when entering details to redeem.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
