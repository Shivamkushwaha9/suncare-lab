'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/components/Toast';

export default function ProfilePage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({ name: '', phone: '', dob: '', address: '' });
  const [bookings, setBookings] = useState([]);
  const [saveLoading, setSaveLoading] = useState(false);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [expandedRow, setExpandedRow] = useState(null);

  useEffect(() => {
    const storedPhone = localStorage.getItem('userPhone');
    
    if (!storedPhone) {
      setLoading(false);
      return;
    }

    setIsLoggedIn(true);
    fetchProfile(storedPhone);
    fetchUserBookings(storedPhone);
  }, []);

  const fetchProfile = async (phone) => {
    try {
      const res = await fetch(`/api/users?phone=${phone}`);
      const data = await res.json();
      
      if (res.ok && data.success) {
        setProfile({
          name: data.user.name,
          phone: data.user.phone,
          dob: data.user.dob || '',
          address: data.user.address || '',
        });
      } else {
        // Fallback to local storage values if user document doesn't exist yet
        const storedName = localStorage.getItem('userName') || 'Patient';
        setProfile({
          name: storedName,
          phone: phone,
          dob: '',
          address: '',
        });
      }
    } catch (err) {
      console.error('Failed to load profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserBookings = async (phone) => {
    setBookingsLoading(true);
    try {
      const res = await fetch(`/api/bookings?phone=${phone}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setBookings(data.bookings);
      }
    } catch (err) {
      console.error('Failed to load bookings:', err);
    } finally {
      setBookingsLoading(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaveLoading(true);

    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: profile.phone,
          name: profile.name,
          dob: profile.dob,
          address: profile.address,
        }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        localStorage.setItem('userName', profile.name);
        // Notify header of name change
        window.dispatchEvent(new Event('auth-change'));
        showToast('Profile saved successfully!', 'success');
      } else {
        showToast(data.message || 'Failed to save profile.', 'error');
      }
    } catch (err) {
      showToast('Connection error. Please try again.', 'error');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userPhone');
    localStorage.removeItem('userName');
    localStorage.removeItem('isAdmin');
    window.dispatchEvent(new Event('auth-change'));
    showToast('Logged out successfully', 'info');
    router.push('/');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="bg-customBg min-h-[80vh] flex justify-center items-center p-6">
        <div className="bg-white border border-gray-150 rounded-custom-lg p-8 w-full max-w-sm shadow-md text-center flex flex-col items-center">
          <span className="text-6xl block mb-4">👤</span>
          <h2 className="font-heading font-extrabold text-primary text-xl mb-2">User Profile</h2>
          <p className="text-gray-500 text-xs md:text-sm mb-6 leading-relaxed">
            Please log in or register to view your profile details and past laboratory bookings.
          </p>
          <button 
            onClick={() => router.push('/')} 
            className="w-full py-3 text-sm font-bold text-white bg-primary hover:bg-primary-dark rounded-full shadow-md transition-all border-none cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-customBg min-h-[85vh] py-10 md:py-16">
      {/* Responsive layout wrapper: Stacks on mobile, 2 columns on tablet/desktop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Profile form (4/12 width) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white border border-gray-150 rounded-custom-lg p-6 md:p-8 shadow-sm text-left">
            <h2 className="font-heading font-extrabold text-primary text-lg md:text-xl mb-6 border-b border-gray-100 pb-3">
              Your Profile
            </h2>
            
            <form onSubmit={handleSaveProfile} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-700" htmlFor="profileName">Full Name</label>
                <input
                  id="profileName"
                  type="text"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-700">Phone Number</label>
                <input
                  type="text"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm bg-gray-100 text-gray-500 cursor-not-allowed"
                  value={`+91 ${profile.phone}`}
                  disabled
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-700" htmlFor="dob">Date of Birth (Optional)</label>
                <input
                  id="dob"
                  type="date"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                  value={profile.dob}
                  onChange={(e) => setProfile({ ...profile, dob: e.target.value })}
                />
                <span className="text-[10px] text-gray-400 leading-normal mt-0.5">
                  If you want, set your DOB to help customize test analysis ranges.
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-700" htmlFor="address">Sample Collection Address (Optional)</label>
                <textarea
                  id="address"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                  placeholder="Enter your home/office address in Thane West"
                  value={profile.address}
                  onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                  rows={3}
                />
                <span className="text-[10px] text-gray-400 leading-normal mt-0.5">
                  Saved address will be auto-filled during your next test booking.
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 text-center text-xs md:text-sm font-bold text-white rounded-full bg-primary hover:bg-primary-dark shadow-md cursor-pointer transition-all border-none mt-2"
                disabled={saveLoading}
              >
                {saveLoading ? 'Saving...' : 'Save Profile Details'}
              </button>
            </form>

            <button
              onClick={handleLogout}
              className="w-full py-3 text-center text-xs md:text-sm font-bold text-danger border-2 border-danger/30 hover:border-danger hover:bg-danger/5 rounded-full cursor-pointer transition-all bg-transparent mt-4"
            >
              Log Out
            </button>
          </div>
        </div>

        {/* Right Column: Bookings list (8/12 width) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-white border border-gray-150 rounded-custom-lg p-6 md:p-8 shadow-sm text-left">
            <h2 className="font-heading font-extrabold text-primary text-lg md:text-xl mb-6 border-b border-gray-100 pb-3">
              Your Diagnostic Bookings ({bookings.length})
            </h2>

            {bookingsLoading ? (
              <div className="flex justify-center items-center py-10">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-12 text-gray-500 flex flex-col items-center">
                <span className="text-5xl block mb-3">📄</span>
                <p className="text-sm font-medium">You have no past bookings scheduled on this mobile number.</p>
                <button 
                  onClick={() => router.push('/tests')} 
                  className="px-6 py-2.5 font-bold text-white bg-primary hover:bg-primary-dark rounded-full transition-all text-xs md:text-sm shadow-sm border-none mt-4 cursor-pointer"
                >
                  Book a Test Now
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {bookings.map((booking) => {
                  const isExpanded = expandedRow === booking.bookingRef;
                  const items = [...booking.tests, ...booking.packages];
                  
                  return (
                    <div 
                      key={booking.bookingRef} 
                      className={`border border-gray-150 rounded-lg overflow-hidden transition-all duration-200 ${isExpanded ? 'bg-primary-light/30 border-primary/20' : 'bg-white hover:bg-gray-50/50'}`}
                    >
                      {/* Booking Summary Clickable row */}
                      <div
                        onClick={() => setExpandedRow(isExpanded ? null : booking.bookingRef)}
                        className="p-4 md:p-5 cursor-pointer flex justify-between items-center flex-wrap gap-4 select-none"
                      >
                        <div>
                          <strong className="text-primary font-bold text-sm md:text-base block">
                            {booking.bookingRef}
                          </strong>
                          <span className="text-[11px] text-gray-400">
                            Ordered: {new Date(booking.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <strong className="text-sm md:text-base text-gray-800">₹{booking.total}</strong>
                            {booking.isSeniorCitizen && (
                              <span className="block text-[9px] text-success font-extrabold">
                                👴 Senior Discount
                              </span>
                            )}
                          </div>
                          
                          <span className={`inline-flex items-center justify-center px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full tracking-wide ${booking.status === 'confirmed' ? 'bg-success/15 text-success' : 'bg-primary/15 text-primary'}`}>
                            {booking.status}
                          </span>
                        </div>
                      </div>

                      {/* Expanded Details drop list */}
                      {isExpanded && (
                        <div className="p-4 md:p-5 bg-gray-50 border-t border-gray-150 animate-scale-in">
                          <h4 className="font-bold text-gray-800 text-xs md:text-sm mb-3">
                            Tests Scheduled for Sample Collection:
                          </h4>
                          <div className="flex flex-col gap-2 mb-4">
                            {items.map((item) => (
                              <div 
                                key={item.id} 
                                className="flex justify-between bg-white px-4 py-2.5 rounded-lg border border-gray-100 text-xs md:text-sm text-gray-700"
                              >
                                <span className="font-medium">{item.name}</span>
                                <strong className="text-primary">₹{item.price}</strong>
                              </div>
                            ))}
                          </div>
                          
                          <div className="flex flex-col gap-1 text-xs text-gray-500 border-t border-gray-150 pt-3">
                            <div className="flex justify-between">
                              <span>Subtotal:</span> 
                              <span>₹{booking.subtotal}</span>
                            </div>
                            {booking.discount > 0 && (
                              <div className="flex justify-between text-success font-bold">
                                <span>Senior Discount (15%):</span> 
                                <span>- ₹{booking.discount}</span>
                              </div>
                            )}
                            <div className="flex justify-between items-center text-gray-800 font-bold border-t border-gray-100 pt-2.5 mt-1.5 text-xs md:text-sm">
                              <span>Grand Total (Pay-at-Collection):</span> 
                              <span className="text-primary text-sm md:text-base">₹{booking.total}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
