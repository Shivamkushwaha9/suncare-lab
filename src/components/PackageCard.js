'use client';

import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/Toast';

export default function PackageCard({ pkg, featured = false }) {
  const { addToCart, removeFromCart, isInCart, openCart } = useCart();
  const { showToast } = useToast();

  const inCart = isInCart(pkg.id);

  const handleBookClick = () => {
    if (!inCart) {
      addToCart({
        id: pkg.id,
        name: pkg.name,
        price: pkg.price,
        type: 'package'
      });
      showToast(`${pkg.name} added to cart`, 'success');
    }
    openCart();
  };

  return (
    <div className={`card package-card ${featured ? 'package-card-featured' : ''}`} style={{
      border: featured ? '2px solid var(--accent)' : '1px solid var(--border-light)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {featured && (
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '-32px',
          background: 'var(--accent)',
          color: '#fff',
          padding: '4px 32px',
          transform: 'rotate(45deg)',
          fontSize: '0.7rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px'
        }}>
          POPULAR
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <span style={{ fontSize: '2.5rem' }}>{pkg.icon || '🏥'}</span>
        <div>
          <span className="badge badge-accent" style={{ textTransform: 'uppercase' }}>Wellness Package</span>
          <h3 style={{ fontSize: '1.4rem', marginTop: '4px', color: 'var(--text)' }}>{pkg.name}</h3>
        </div>
      </div>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
        {pkg.description}
      </p>

      <div style={{ marginBottom: '24px' }}>
        <strong style={{ fontSize: '0.9rem', color: 'var(--text)', display: 'block', marginBottom: '12px' }}>
          Tests Included ({pkg.testsIncluded.length}):
        </strong>
        <ul style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
          fontSize: '0.85rem',
          color: 'var(--text-muted)'
        }}>
          {pkg.testsIncluded.map((test, index) => (
            <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: 'var(--success)' }}>✓</span>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{test}</span>
            </li>
          ))}
        </ul>
      </div>

      <div style={{
        background: 'var(--primary-light)',
        padding: '12px 16px',
        borderRadius: '8px',
        fontSize: '0.8rem',
        color: 'var(--primary-dark)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '24px'
      }}>
        <span>🕒</span>
        <span>{pkg.fastingRequired} Fasting Required Before Sample Collection.</span>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: '1px solid var(--border-light)',
        paddingTop: '20px'
      }}>
        <div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block' }}>Package Price</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)' }}>₹{pkg.price}</span>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/- Only</span>
          </div>
        </div>

        <button
          onClick={handleBookClick}
          className={`btn ${featured ? 'btn-accent' : 'btn-primary'}`}
          style={{ padding: '12px 28px', borderRadius: '30px' }}
        >
          {inCart ? 'View Cart ✓' : 'Book Now'}
        </button>
      </div>
    </div>
  );
}
