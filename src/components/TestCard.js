'use client';

import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/Toast';

export default function TestCard({ test }) {
  const { addToCart, removeFromCart, isInCart } = useCart();
  const { showToast } = useToast();
  
  const inCart = isInCart(test.id);
  const discountPercent = Math.round(((test.marketPrice - test.price) / test.marketPrice) * 100);

  const handleCartClick = () => {
    if (inCart) {
      removeFromCart(test.id);
      showToast(`${test.name} removed from cart`, 'info');
    } else {
      addToCart({
        id: test.id,
        name: test.name,
        price: test.price,
        type: 'test'
      });
      showToast(`${test.name} added to cart`, 'success');
    }
  };

  return (
    <div className="card test-card">
      <div className="test-card-header">
        <span className="test-card-icon" style={{ fontSize: '2rem' }}>{test.icon || '🔬'}</span>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span className="badge badge-primary">{test.category}</span>
            {test.isNew && <span className="badge badge-accent">NEW</span>}
          </div>
          <h3 style={{ fontSize: '1.2rem', marginTop: '6px', color: 'var(--text)' }}>{test.name}</h3>
        </div>
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '12px 0', minHeight: '40px' }}>
        {test.description}
      </p>

      {test.parameters && test.parameters.length > 0 && (
        <div className="test-parameters">
          <strong style={{ fontSize: '0.8rem', color: 'var(--text)' }}>Includes {test.parameters.length} Parameters:</strong>
          <ul style={{
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            margin: '6px 0 16px',
            paddingLeft: '12px',
            listStyleType: 'disc',
            display: 'grid',
            gridTemplateColumns: test.parameters.length > 3 ? '1fr 1fr' : '1fr',
            gap: '4px'
          }}>
            {test.parameters.slice(0, 6).map((param, index) => (
              <li key={index} style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{param}</li>
            ))}
            {test.parameters.length > 6 && (
              <li style={{ color: 'var(--primary)', fontWeight: 600 }}>+ {test.parameters.length - 6} more</li>
            )}
          </ul>
        </div>
      )}

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'auto',
        borderTop: '1px solid var(--border-light)',
        paddingTop: '16px'
      }}>
        <div className="test-card-price">
          <span className="price-market" style={{ textDecoration: 'line-through', color: 'var(--danger)', fontSize: '0.9rem', marginRight: '8px' }}>
            ₹{test.marketPrice}
          </span>
          <span className="price-our" style={{ fontWeight: 700, fontSize: '1.3rem', color: 'var(--primary)' }}>
            ₹{test.price}
          </span>
          <span className="badge badge-success" style={{ marginLeft: '8px', fontSize: '0.7rem' }}>
            {discountPercent}% OFF
          </span>
        </div>

        <button
          onClick={handleCartClick}
          className={`btn btn-sm ${inCart ? 'btn-success' : 'btn-primary'}`}
          style={{ padding: '8px 16px', borderRadius: '20px' }}
        >
          {inCart ? 'Added ✓' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
