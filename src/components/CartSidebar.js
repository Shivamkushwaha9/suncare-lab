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
  const [isHomeCollection, setIsHomeCollection] = useState(true);
  const [loading, setLoading] = useState(false);
  
  const [address, setAddress] = useState('');
  
  // States to pass to success modal
  const [successStep, setSuccessStep] = useState(1); // 1: normal OTP flow, 3: direct success screen
  const [bookingResult, setBookingResult] = useState(null);

  useEffect(() => {
    if (isCartOpen) {
      const storedPhone = localStorage.getItem('userPhone');
      setIsLoggedIn(!!storedPhone);
      setLoading(false);
      setIsSeniorCitizen(false);
      setAddress('');

      if (storedPhone) {
        // Fetch saved address from DB
        fetch(`/api/users?phone=${storedPhone}`)
          .then(res => res.json())
          .then(data => {
            if (data.success && data.user) {
              setAddress(data.user.address || '');
            }
          })
          .catch(err => console.error('Error fetching user address:', err));
      }
    }
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  // Calculate prices
  const discount = isSeniorCitizen ? Math.round(subtotal * 0.15) : 0;
  const total = subtotal - discount;

  const handleProceed = async () => {
    // Validate address before booking/proceeding if home collection is requested
    if (isHomeCollection && !address.trim()) {
      showToast('Please enter your sample collection address.', 'error');
      return;
    }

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
        address: isHomeCollection ? address.trim() : '',
        isHomeCollection,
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
      {/* Backdrop overlay */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-[1100] transition-opacity duration-300"
        onClick={closeCart}
      />
      
      {/* Drawer Container (width 100% on mobile, 450px max-width on larger devices) */}
      <div className="fixed top-0 right-0 w-full sm:max-w-[450px] h-screen bg-white shadow-2xl z-[1200] flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center bg-primary text-white">
          <h2 className="font-heading font-bold text-base md:text-lg text-white">Your Booking Cart ({cartItems.length})</h2>
          <button 
            onClick={closeCart} 
            className="text-xl text-white/80 hover:text-white cursor-pointer select-none border-none bg-transparent"
            aria-label="Close Cart"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col justify-center items-center text-center gap-4 text-gray-500">
              <span className="text-5xl">🛒</span>
              <p className="text-sm font-medium">Your cart is empty.</p>
              <button 
                onClick={closeCart} 
                className="px-5 py-2 border-2 border-primary text-primary text-xs font-bold rounded-full hover:bg-primary hover:text-white transition-all"
              >
                Browse Tests & Packages
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {cartItems.map((item) => (
                <div 
                  key={item.id} 
                  className="flex justify-between items-center p-3.5 border border-gray-100 rounded-custom bg-gray-50/50 gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 text-[9px] font-bold uppercase rounded-full bg-primary-light text-primary tracking-wide mb-1">
                      {item.type === 'package' ? 'wellness package' : 'individual test'}
                    </span>
                    <h4 className="font-semibold text-gray-800 text-sm overflow-hidden text-ellipsis white-space-nowrap" title={item.name}>
                      {item.name}
                    </h4>
                    <span className="font-bold text-primary text-sm block mt-0.5">
                      ₹{item.price}
                    </span>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-lg text-danger/80 hover:text-danger cursor-pointer p-1.5 border-none bg-transparent"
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

        {/* Footer Checkout Panel */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-gray-200 bg-gray-50">
            {/* Senior Citizen Checkbox for logged-in users */}
            {isLoggedIn && (
              <div className="flex items-center gap-2.5 mb-4 bg-primary-light border border-primary/10 p-3 rounded-lg">
                <input
                  id="cart-senior"
                  type="checkbox"
                  checked={isSeniorCitizen}
                  onChange={(e) => setIsSeniorCitizen(e.target.checked)}
                  className="w-4 h-4 cursor-pointer accent-primary"
                />
                <label 
                  htmlFor="cart-senior" 
                  className="text-xs font-bold text-primary-dark cursor-pointer select-none"
                >
                  👴 Patient is a Senior Citizen (15% Off)
                </label>
              </div>
            )}

            {/* Home Sample Collection Toggle Checkbox */}
            <div className="flex items-center gap-2.5 mb-4 bg-gray-100 p-3 rounded-lg border border-gray-200">
              <input
                id="cart-home-collection"
                type="checkbox"
                checked={isHomeCollection}
                onChange={(e) => setIsHomeCollection(e.target.checked)}
                className="w-4 h-4 cursor-pointer accent-primary"
              />
              <label 
                htmlFor="cart-home-collection" 
                className="text-xs font-bold text-gray-700 cursor-pointer select-none"
              >
                🛵 Home Sample Collection
              </label>
            </div>

            {/* Sample Collection Address input */}
            <div className="mb-4">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5 mb-1.5">
                <span>📍</span>
                <span>Collection Address {isHomeCollection ? <span className="text-danger font-extrabold">(Required)</span> : <span className="text-gray-400 font-normal">(Optional)</span>}</span>
              </label>
              <textarea
                placeholder={isHomeCollection ? "Enter complete collection address in Thane West" : "Address optional (e.g. if you prefer lab collection)"}
                className="w-full p-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={2}
                required={isHomeCollection}
              />
            </div>

            {/* Price breakdown */}
            <div className="flex flex-col gap-1.5 mb-4">
              <div className="flex justify-between text-xs text-gray-500">
                <span>Subtotal:</span>
                <span>₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-xs text-success font-bold">
                  <span>Senior Citizen Discount (15%):</span>
                  <span>- ₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between items-center border-t border-gray-200 pt-2 mt-1">
                <span className="font-bold text-gray-800 text-xs md:text-sm">Total Payable:</span>
                <span className="font-heading font-extrabold text-xl md:text-2xl text-primary">₹{total}</span>
              </div>
            </div>
            
            <button
              onClick={handleProceed}
              className="w-full py-3.5 text-center text-xs md:text-sm font-bold text-white rounded-full bg-primary hover:bg-primary-dark shadow-md cursor-pointer transition-all border-none"
              disabled={loading}
            >
              {loading ? 'Scheduling Booking...' : (isLoggedIn ? 'Book Instantly' : 'Proceed to Book')}
            </button>
            <p className="text-[10px] text-gray-400 text-center mt-2.5">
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
        address={isHomeCollection ? address : ''}
        isHomeCollection={isHomeCollection}
      />
    </>
  );
}
