'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/Toast';

export default function OtpModal({ isOpen, onClose, isCheckout = false, initialStep = 1, initialBookingResult = null, address = '', isHomeCollection = true }) {
  const router = useRouter();
  const { cartItems, subtotal, clearCart, closeCart } = useCart();
  const { showToast } = useToast();

  const [step, setStep] = useState(initialStep); // 1: Name + Phone, 2: OTP, 3: Success Screen
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSeniorCitizen, setIsSeniorCitizen] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bookingResult, setBookingResult] = useState(initialBookingResult);

  // Sync state if props change (e.g. direct booking skips straight to step 3)
  useEffect(() => {
    setStep(initialStep);
    if (initialBookingResult) {
      setBookingResult(initialBookingResult);
    }
  }, [initialStep, initialBookingResult, isOpen]);

  // Load existing user name if present
  useEffect(() => {
    if (isOpen) {
      const storedName = localStorage.getItem('userName') || '';
      const storedPhone = localStorage.getItem('userPhone') || '';
      setPatientName(storedName);
      setPhone(storedPhone);
      setError('');
      setOtp('');
      setLoading(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    onClose();
  };

  // Step 1: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');

    if (phone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        showToast('OTP code sent successfully (Simulated: 1234)', 'success');
        setStep(2);
      } else {
        setError(data.message || 'Failed to send OTP.');
      }
    } catch (err) {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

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
          address: isHomeCollection ? (address || authData.address || '') : '',
          isHomeCollection,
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
          showToast('Booking created successfully!', 'success');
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
      setError('Connection error during verification.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-[2500] p-4 transition-all duration-300">
      {/* Modal Content Wrapper */}
      <div className="bg-white p-6 md:p-8 rounded-custom-lg w-full max-w-[480px] shadow-2xl relative max-h-[calc(100vh-32px)] overflow-y-auto animate-scale-in">
        {/* Close Button */}
        <button 
          onClick={handleClose} 
          className="absolute top-4 right-4 text-xl text-gray-400 hover:text-gray-600 cursor-pointer select-none border-none bg-transparent"
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Step 1: Info & Send OTP */}
        {step === 1 && (
          <form onSubmit={handleSendOtp}>
            <h2 className="font-heading font-extrabold text-primary text-xl md:text-2xl mb-2 text-left">
              {isCheckout ? 'Patient Details' : 'Login / Register'}
            </h2>
            <p className="text-xs text-gray-500 mb-6 leading-relaxed text-left">
              {isCheckout 
                ? 'Enter patient details and verify mobile to schedule home collection.'
                : 'Enter your mobile number to log in or register instantly.'}
            </p>

            {error && (
              <div className="inline-flex items-center justify-center px-3.5 py-2.5 rounded bg-danger-light text-danger text-xs font-semibold w-full mb-4 text-left leading-normal">
                ⚠️ {error}
              </div>
            )}

            {/* Name input */}
            {(!localStorage.getItem('userName') || isCheckout) && (
              <div className="flex flex-col gap-1 mb-4">
                <label className="text-xs font-semibold text-gray-700 text-left" htmlFor="patientName">
                  {isCheckout ? 'Patient Full Name' : 'Full Name (For Registration)'}
                </label>
                <input
                  id="patientName"
                  type="text"
                  placeholder="Enter full name"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  required={isCheckout}
                />
              </div>
            )}

            {/* Phone input */}
            <div className="flex flex-col gap-1 mb-4">
              <label className="text-xs font-semibold text-gray-700 text-left" htmlFor="phone">Mobile Number</label>
              <div className="flex gap-2">
                <span className="inline-flex items-center px-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 text-sm font-semibold select-none">
                  +91
                </span>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Enter 10-digit number"
                  className="flex-1 px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  required
                />
              </div>
            </div>

            {/* Senior citizen discount toggle (only during guest checkouts) */}
            {isCheckout && (
              <div className="flex items-center gap-2.5 mb-6 bg-primary-light border border-primary/10 p-3 rounded-lg">
                <input
                  id="modal-senior"
                  type="checkbox"
                  checked={isSeniorCitizen}
                  onChange={(e) => setIsSeniorCitizen(e.target.checked)}
                  className="w-4 h-4 cursor-pointer accent-primary"
                />
                <label 
                  htmlFor="modal-senior" 
                  className="text-xs font-bold text-primary-dark cursor-pointer select-none text-left"
                >
                  👴 Patient is a Senior Citizen (15% Off)
                </label>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 text-center text-sm font-bold text-white rounded-full bg-primary hover:bg-primary-dark shadow-md cursor-pointer transition-all border-none"
              disabled={loading}
            >
              {loading ? 'Sending OTP...' : 'Send OTP Code'}
            </button>
          </form>
        )}

        {/* Step 2: OTP Entry Verification */}
        {step === 2 && (
          <form onSubmit={handleVerifyOtp}>
            <h2 className="font-heading font-extrabold text-primary text-xl md:text-2xl mb-2 text-left">Verify OTP Code</h2>
            <p className="text-xs text-gray-500 mb-6 leading-relaxed text-left">
              An OTP code was sent to <strong className="text-gray-700">+91 {phone}</strong>. Enter code <code className="bg-gray-100 px-1 py-0.5 text-primary rounded font-mono">1234</code> to verify.
            </p>

            {error && (
              <div className="inline-flex items-center justify-center px-3.5 py-2.5 rounded bg-danger-light text-danger text-xs font-semibold w-full mb-4 text-left leading-normal">
                ⚠️ {error}
              </div>
            )}

            <div className="flex flex-col gap-1 mb-6">
              <label className="text-xs font-semibold text-gray-700 text-left" htmlFor="otpCode">One-Time Password</label>
              <input
                id="otpCode"
                type="text"
                placeholder="Enter 4-digit code (1234)"
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm text-center tracking-widest font-mono focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                maxLength={4}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                required
              />
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="submit"
                className="w-full py-3 text-center text-sm font-bold text-white rounded-full bg-primary hover:bg-primary-dark shadow-md cursor-pointer transition-all border-none"
                disabled={loading}
              >
                {loading ? 'Verifying...' : 'Verify & Continue'}
              </button>
              <button
                type="button"
                className="w-full py-3 text-center text-xs font-semibold text-primary hover:underline bg-transparent border-none"
                onClick={() => setStep(1)}
              >
                Back to Edit Number
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Success Screen (Checkout completion) */}
        {step === 3 && bookingResult && (
          <div className="text-center">
            <span className="text-5xl block mb-4 animate-bounce">🎉</span>
            <h2 className="font-heading font-extrabold text-success text-xl md:text-2xl mb-1">Booking Confirmed!</h2>
            <p className="text-xs text-gray-500 mb-6">Your home sample collection order is confirmed.</p>

            <div className="bg-gray-50 rounded-lg border border-gray-200/80 p-4 mb-6 text-left text-xs text-gray-600 flex flex-col gap-2">
              <div>
                <span className="text-gray-400">Reference:</span> 
                <strong className="float-right font-mono text-gray-800 text-sm">{bookingResult.bookingRef}</strong>
              </div>
              <div>
                <span className="text-gray-400">Patient:</span> 
                <strong className="float-right text-gray-800">{bookingResult.patientName}</strong>
              </div>
              <div>
                <span className="text-gray-400">Phone:</span> 
                <strong className="float-right text-gray-800">+91 {bookingResult.phone}</strong>
              </div>
              <div className="border-t border-gray-200 pt-2 mt-1">
                <span className="font-bold text-gray-700">Total payable (at collection):</span> 
                <strong className="float-right font-heading font-bold text-primary text-sm">₹{bookingResult.total}</strong>
              </div>
            </div>

            <p className="text-[11px] text-gray-500 leading-normal mb-6">
              Our certified phlebotomist will contact you on <strong className="text-gray-700">+91 {bookingResult.phone}</strong> to confirm the visit schedule at your address: <em className="text-gray-700 font-medium block mt-1">{bookingResult.address || ' Thane West'}</em>. Reports will be sent via Email/WhatsApp within 24 hours.
            </p>

            <button
              onClick={handleClose}
              className="w-full py-3 text-center text-sm font-bold text-white rounded-full bg-success hover:bg-success/90 shadow-md cursor-pointer transition-all border-none"
            >
              Back to Website
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
