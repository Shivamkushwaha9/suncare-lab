'use client';

import { useCart } from '@/context/CartContext';
import { useState, useEffect } from 'react';
import { useToast } from '@/components/Toast';
import OtpModal from './OtpModal';

export default function CartSidebar() {
  const { cartItems, isCartOpen, closeCart, removeFromCart, subtotal, clearCart } = useCart();
  const { showToast } = useToast();

  const [isOtpOpen, setIsOtpOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSeniorCitizen, setIsSeniorCitizen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // States to pass to success modal
  const [successStep, setSuccessStep] = useState(1); // 1: normal OTP flow, 3: direct success screen
  const [bookingResult, setBookingResult] = useState(null);

  useEffect(() => {
    if (isCartOpen) {
      const storedPhone = localStorage.getItem('userPhone');
      setIsLoggedIn(!!storedPhone);
      setLoading(false);
      setIsSeniorCitizen(false);
    }
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  // Calculate prices
  const discount = isSeniorCitizen ? Math.round(subtotal * 0.15) : 0;
  const total = subtotal - discount;

  const handleProceed = async () => {
    // 1. If NOT logged in, trigger normal OTP phone verification modal
    if (!isLoggedIn) {
      closeCart();
      setSuccessStep(1);
      setBookingResult(null);
      setIsOtpOpen(true);
      return;
    }

    // 2. If already logged in, book directly! No name/phone/OTP verification questions
    setLoading(true);
    try {
      const storedName = localStorage.getItem('userName') || 'Patient';
      const storedPhone = localStorage.getItem('userPhone');

      const tests = cartItems.filter(item => item.type === 'test');
      const packages = cartItems.filter(item => item.type === 'package');

      const bookingPayload = {
        patientName: storedName,
        phone: storedPhone,
        isSeniorCitizen,
        tests,
        packages,
        subtotal,
        discount,
        total,
      };

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingPayload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        showToast('Booking created successfully!', 'success');
        
        // Save the booking result
        setBookingResult(data.booking);
        
        // Clear the cart
        clearCart();
        
        // Close Cart Sidebar
        closeCart();
        
        // Open OtpModal straight to Step 3 (Success Screen)
        setSuccessStep(3);
        setIsOtpOpen(true);
      } else {
        showToast(data.message || 'Failed to complete booking. Please try again.', 'error');
      }
    } catch (err) {
      showToast('Connection error. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="cart-sidebar-overlay" onClick={closeCart} style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'rgba(0, 0, 0, 0.5)',
        zIndex: 1100,
        backdropFilter: 'blur(3px)'
      }} />
      
      <div className="cart-sidebar" style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: '100%',
        maxWidth: '450px',
        height: '100vh',
        background: '#fff',
        boxShadow: '-4px 0 24px rgba(0, 0, 0, 0.15)',
        zIndex: 1200,
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideInRight 0.3s ease'
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--primary)',
          color: '#fff'
        }}>
          <h2 style={{ fontSize: '1.25rem', color: '#fff' }}>Your Booking Cart ({cartItems.length})</h2>
          <button onClick={closeCart} style={{
            fontSize: '1.5rem',
            color: '#fff',
            cursor: 'pointer'
          }} aria-label="Close Cart">✕</button>
        </div>

        {/* Content */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px'
        }}>
          {cartItems.length === 0 ? (
            <div style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              gap: '16px',
              color: 'var(--text-muted)'
            }}>
              <span style={{ fontSize: '3rem' }}>🛒</span>
              <p>Your cart is empty.</p>
              <button onClick={closeCart} className="btn btn-outline" style={{ borderRadius: '20px' }}>
                Browse Tests & Packages
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {cartItems.map((item) => (
                <div key={item.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px',
                  border: '1px solid var(--border-light)',
                  borderRadius: '8px',
                  background: 'var(--border-light)'
                }}>
                  <div style={{ flex: 1, marginRight: '16px' }}>
                    <span className="badge badge-primary" style={{ fontSize: '0.65rem', marginBottom: '4px' }}>
                      {item.type === 'package' ? 'wellness package' : 'individual test'}
                    </span>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text)' }}>{item.name}</h4>
                    <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary)', display: 'block', marginTop: '4px' }}>
                      ₹{item.price}
                    </span>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      color: 'var(--danger)',
                      background: 'none',
                      border: 'none',
                      fontSize: '1.2rem',
                      cursor: 'pointer',
                      padding: '8px'
                    }}
                    title="Remove item"
                    aria-label="Remove item"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div style={{
            padding: '24px',
            borderTop: '1px solid var(--border)',
            background: '#fff'
          }}>
            {/* Senior Citizen Checkbox for logged-in users */}
            {isLoggedIn && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '16px',
                background: 'var(--primary-light)',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid rgba(0, 86, 184, 0.1)'
              }}>
                <input
                  id="cart-senior"
                  type="checkbox"
                  checked={isSeniorCitizen}
                  onChange={(e) => setIsSeniorCitizen(e.target.checked)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <label htmlFor="cart-senior" style={{ fontSize: '0.85rem', color: 'var(--primary-dark)', cursor: 'pointer', fontWeight: 600 }}>
                  👴 Patient is a Senior Citizen (15% Off)
                </label>
              </div>
            )}

            {/* Price breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                <span>Subtotal:</span>
                <span>₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--success)', fontWeight: 600 }}>
                  <span>Senior Citizen Discount (15%):</span>
                  <span>- ₹{discount}</span>
                </div>
              )}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid var(--border-light)',
                paddingTop: '10px',
                marginTop: '4px'
              }}>
                <span style={{ fontWeight: 700, color: 'var(--text)' }}>Total Payable:</span>
                <span style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)' }}>₹{total}</span>
              </div>
            </div>
            
            <button
              onClick={handleProceed}
              className="btn btn-primary"
              disabled={loading}
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: '30px',
                fontSize: '1.05rem',
                boxShadow: 'var(--shadow-md)'
              }}
            >
              {loading ? 'Scheduling Booking...' : (isLoggedIn ? 'Book Instantly' : 'Proceed to Book')}
            </button>
            <p style={{
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              textAlign: 'center',
              marginTop: '12px'
            }}>
              {isLoggedIn 
                ? `⚡ Logged in. Booking will use your registered profile contact.`
                : `🔒 Verified Booking. Phone number verification required at checkout.`}
            </p>
          </div>
        )}
      </div>

      {/* OTP Booking Modal */}
      <OtpModal
        isOpen={isOtpOpen}
        onClose={() => setIsOtpOpen(false)}
        isCheckout={successStep === 1}
        initialStep={successStep}
        initialBookingResult={bookingResult}
      />
    </>
  );
}
