'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/Toast';

export default function OtpModal({ isOpen, onClose, isCheckout = false, initialStep = 1, initialBookingResult = null }) {
  const router = useRouter();
  const { cartItems, subtotal, clearCart, closeCart } = useCart();
  const { showToast } = useToast();

  const [step, setStep] = useState(initialStep); // 1: Info/Send OTP, 2: Enter OTP, 3: Success Booking
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSeniorCitizen, setIsSeniorCitizen] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bookingResult, setBookingResult] = useState(initialBookingResult);

  // Reset states when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setStep(initialStep);
      setOtp('');
      setError('');
      setBookingResult(initialBookingResult);
      
      // Auto fill profile details if already logged in
      const storedPhone = localStorage.getItem('userPhone');
      const storedName = localStorage.getItem('userName');
      if (storedPhone) {
        setPhone(storedPhone);
      }
      if (storedName) {
        setPatientName(storedName);
      }
    }
  }, [isOpen, initialStep, initialBookingResult]);

  if (!isOpen) return null;

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (isCheckout && !patientName.trim()) {
      setError('Please enter patient name.');
      return;
    }
    if (phone.length !== 10 || !/^\d+$/.test(phone)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        showToast('OTP sent successfully (Simulated: Use code 1234)', 'info');
        setStep(2);
      } else {
        setError(data.message || 'Failed to send OTP. Please try again.');
      }
    } catch (err) {
      setError('Connection error. Please check your network.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp.length !== 4 || !/^\d+$/.test(otp)) {
      setError('Please enter a valid 4-digit OTP.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const authRes = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp, name: patientName }),
      });
      const authData = await authRes.json();

      if (!authRes.ok || !authData.verified) {
        setError(authData.message || 'Invalid OTP. Please use 1234.');
        setLoading(false);
        return;
      }

      // Save persistent session details
      localStorage.setItem('userPhone', phone);
      localStorage.setItem('userName', authData.name);
      if (authData.isAdmin) {
        localStorage.setItem('isAdmin', 'true');
      }

      // Dispatch auth change event to notify Header
      window.dispatchEvent(new Event('auth-change'));
      
      // Hide cart panel
      closeCart();

      // Check if Admin
      if (authData.isAdmin) {
        showToast('Admin logged in successfully', 'success');
        handleClose();
        router.push('/admin');
        return;
      }

      // If it is a Checkout Booking Flow
      if (isCheckout && cartItems.length > 0) {
        const discount = isSeniorCitizen ? Math.round(subtotal * 0.15) : 0;
        const total = subtotal - discount;

        const tests = cartItems.filter(item => item.type === 'test');
        const packages = cartItems.filter(item => item.type === 'package');

        const bookingPayload = {
          patientName: patientName || authData.name,
          phone,
          isSeniorCitizen,
          tests,
          packages,
          subtotal,
          discount,
          total,
        };

        const bookingRes = await fetch('/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bookingPayload),
        });

        const bookingData = await bookingRes.json();

        if (bookingRes.ok && bookingData.success) {
          setBookingResult(bookingData.booking);
          clearCart();
          setStep(3);
        } else {
          setError(bookingData.message || 'Failed to complete booking. Please try again.');
        }
      } else {
        // Just a simple Header Login
        showToast(`Welcome back, ${authData.name}!`, 'success');
        handleClose();
      }
    } catch (err) {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setPatientName('');
    setPhone('');
    setIsSeniorCitizen(false);
    setOtp('');
    setError('');
    setBookingResult(null);
    onClose();
  };

  return (
    <div className="modal-overlay" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: 'rgba(0,0,0,0.6)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1300,
      backdropFilter: 'blur(5px)'
    }}>
      <div className="modal-content" style={{
        background: '#fff',
        padding: '32px',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '480px',
        boxShadow: 'var(--shadow-xl)',
        position: 'relative',
        animation: 'fadeInUp 0.3s ease'
      }}>
        {/* Close Button */}
        <button onClick={handleClose} style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          fontSize: '1.25rem',
          cursor: 'pointer',
          color: 'var(--text-muted)'
        }} aria-label="Close modal">✕</button>

        {/* Step 1: Info & Send OTP */}
        {step === 1 && (
          <form onSubmit={handleSendOtp}>
            <h2 className="heading-font" style={{ color: 'var(--primary)', marginBottom: '8px' }}>
              {isCheckout ? 'Booking Patient Details' : 'Login / Register'}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
              {isCheckout 
                ? 'Enter patient details and verify mobile to schedule home collection.'
                : 'Enter your mobile number to log in or register instantly.'}
            </p>

            {error && <div className="badge badge-danger" style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '16px', borderRadius: '6px', textAlign: 'left', textTransform: 'none' }}>⚠️ {error}</div>}

            {/* Name is required for checkout, or optional for simple login */}
            {(!localStorage.getItem('userName') || isCheckout) && (
              <div className="form-group">
                <label className="form-label" htmlFor="patientName">
                  {isCheckout ? 'Patient Full Name' : 'Full Name (For Registration)'}
                </label>
                <input
                  id="patientName"
                  type="text"
                  placeholder="Enter full name"
                  className="form-input"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  required={isCheckout}
                />
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="phone">Mobile Number</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span className="form-input" style={{ width: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--border-light)', border: '2px solid var(--border)', padding: 0 }}>+91</span>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Enter 10-digit number"
                  className="form-input"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  required
                />
              </div>
            </div>

            {isCheckout && (
              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '24px 0' }}>
                <input
                  id="senior"
                  type="checkbox"
                  checked={isSeniorCitizen}
                  onChange={(e) => setIsSeniorCitizen(e.target.checked)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <label htmlFor="senior" style={{ fontSize: '0.9rem', color: 'var(--text)', cursor: 'pointer' }}>
                  👴 Patient is a <strong>Senior Citizen (60+)</strong> (15% Discount applies)
                </label>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px', borderRadius: '30px' }}
              disabled={loading}
            >
              {loading ? 'Sending OTP...' : 'Send OTP Verification'}
            </button>
          </form>
        )}

        {/* Step 2: Enter OTP */}
        {step === 2 && (
          <form onSubmit={handleVerifyOtp}>
            <h2 className="heading-font" style={{ color: 'var(--primary)', marginBottom: '8px' }}>Verify Number</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
              We sent a 4-digit code to <strong>+91 {phone}</strong>.
            </p>

            {error && <div className="badge badge-danger" style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '16px', borderRadius: '6px', textAlign: 'left', textTransform: 'none' }}>⚠️ {error}</div>}

            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <label className="form-label" style={{ alignSelf: 'flex-start' }} htmlFor="otp">Enter 4-Digit OTP</label>
              <input
                id="otp"
                type="text"
                maxLength={4}
                placeholder="••••"
                className="form-input"
                style={{
                  fontSize: '2rem',
                  letterSpacing: '12px',
                  textAlign: 'center',
                  fontWeight: 'bold',
                  maxWidth: '200px',
                  margin: '12px 0'
                }}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                required
              />
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Simulated environment: Enter <strong>1234</strong></span>
            </div>

            <button
              type="submit"
              className="btn btn-success"
              style={{ width: '100%', padding: '14px', borderRadius: '30px', marginTop: '16px' }}
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Verify & Log In'}
            </button>

            <button
              type="button"
              className="btn"
              style={{ width: '100%', marginTop: '12px', color: 'var(--text-muted)', fontSize: '0.85rem' }}
              onClick={() => setStep(1)}
              disabled={loading}
            >
              ← Edit Details
            </button>
          </form>
        )}

        {/* Step 3: Success Booking Screen */}
        {step === 3 && bookingResult && (
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '4rem', color: 'var(--success)', display: 'block', marginBottom: '12px', animation: 'float 2s infinite ease-in-out' }}>🎉</span>
            <h2 className="heading-font" style={{ color: 'var(--success)', marginBottom: '8px' }}>Booking Confirmed!</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
              Thank you, {bookingResult.patientName}. Your booking has been successfully scheduled.
            </p>

            <div style={{
              background: 'var(--primary-light)',
              padding: '20px',
              borderRadius: '12px',
              textAlign: 'left',
              marginBottom: '24px',
              fontSize: '0.9rem'
            }}>
              <div style={{ marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Booking Reference:</span>
                <strong style={{ float: 'right', color: 'var(--primary-dark)' }}>{bookingResult.bookingRef}</strong>
              </div>
              <div style={{ marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Mobile Number:</span>
                <strong style={{ float: 'right' }}>+91 {bookingResult.phone}</strong>
              </div>
              <div style={{ borderTop: '1px dashed var(--border)', margin: '12px 0', paddingTop: '12px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Total Amount:</span>
                <strong style={{ float: 'right', fontSize: '1.2rem', color: 'var(--primary)' }}>₹{bookingResult.total}</strong>
              </div>
              {bookingResult.isSeniorCitizen && (
                <div style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 600 }}>
                  👵 Senior Citizen 15% discount applied (Saved ₹{bookingResult.discount}!)
                </div>
              )}
            </div>

            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
              Our phlebotomist will contact you shortly to schedule the home sample collection at Thane West.
            </p>

            <button
              onClick={handleClose}
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px', borderRadius: '30px' }}
            >
              Done & Return
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
