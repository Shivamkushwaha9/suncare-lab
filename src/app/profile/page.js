'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/components/Toast';

export default function ProfilePage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({ name: '', phone: '', dob: '' });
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
        });
      } else {
        // Fallback to local storage values if user document doesn't exist yet
        const storedName = localStorage.getItem('userName') || 'Patient';
        setProfile({
          name: storedName,
          phone: phone,
          dob: '',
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
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <div className="spinner" style={{ width: '40px', height: '40px', border: '4px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div style={{ background: 'var(--bg)', minHeight: '80vh', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '24px' }}>
        <div className="card" style={{ maxWidth: '400px', width: '100%', textAlign: 'center', padding: '40px 24px' }}>
          <span style={{ fontSize: '4rem', display: 'block', marginBottom: '16px' }}>👤</span>
          <h2 className="heading-font" style={{ color: 'var(--primary)', marginBottom: '8px' }}>User Profile</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
            Please log in or register to view your profile details and past laboratory bookings.
          </p>
          <button onClick={() => router.push('/')} className="btn btn-primary" style={{ width: '100%', borderRadius: '30px' }}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '85vh', padding: '40px 0 80px' }}>
      <div className="container profile-layout">
        
        {/* Profile Card Side */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card" style={{ padding: '32px 24px' }}>
            <h2 className="heading-font" style={{ color: 'var(--primary)', marginBottom: '24px', borderBottom: '1px solid var(--border-light)', paddingBottom: '12px' }}>
              Your Profile
            </h2>
            
            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label" htmlFor="profileName">Full Name</label>
                <input
                  id="profileName"
                  type="text"
                  className="form-input"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  className="form-input"
                  value={`+91 ${profile.phone}`}
                  disabled
                  style={{ background: 'var(--border-light)', cursor: 'not-allowed', color: 'var(--text-muted)' }}
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label" htmlFor="dob">Date of Birth (Optional)</label>
                <input
                  id="dob"
                  type="date"
                  className="form-input"
                  value={profile.dob}
                  onChange={(e) => setProfile({ ...profile, dob: e.target.value })}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
                  If you want, set your DOB to help customize test analysis ranges.
                </span>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', borderRadius: '30px', marginTop: '8px' }}
                disabled={saveLoading}
              >
                {saveLoading ? 'Saving...' : 'Save Profile Details'}
              </button>
            </form>

            <button
              onClick={handleLogout}
              className="btn btn-outline"
              style={{ width: '100%', borderRadius: '30px', marginTop: '16px', borderColor: 'var(--danger)', color: 'var(--danger)' }}
            >
              Log Out
            </button>
          </div>
        </div>

        {/* Bookings Table Side */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card" style={{ padding: '32px 24px' }}>
            <h2 className="heading-font" style={{ color: 'var(--primary)', marginBottom: '24px', borderBottom: '1px solid var(--border-light)', paddingBottom: '12px' }}>
              Your Diagnostic Bookings ({bookings.length})
            </h2>

            {bookingsLoading ? (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
                <div className="spinner" style={{ width: '40px', height: '40px', border: '4px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
              </div>
            ) : bookings.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
                <span style={{ fontSize: '3rem', display: 'block', marginBottom: '12px' }}>📄</span>
                <p>You have no past bookings scheduled on this mobile number.</p>
                <button onClick={() => router.push('/tests')} className="btn btn-primary" style={{ marginTop: '16px', borderRadius: '20px' }}>
                  Book a Test Now
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {bookings.map((booking) => {
                  const isExpanded = expandedRow === booking.bookingRef;
                  const items = [...booking.tests, ...booking.packages];
                  
                  return (
                    <div key={booking.bookingRef} style={{
                      border: '1px solid var(--border)',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      background: isExpanded ? 'var(--primary-light)' : '#fff',
                      transition: 'background 0.2s'
                    }}>
                      <div
                        onClick={() => setExpandedRow(isExpanded ? null : booking.bookingRef)}
                        style={{
                          padding: '20px',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '12px'
                        }}
                      >
                        <div>
                          <strong style={{ color: 'var(--primary-dark)', fontSize: '1.05rem', display: 'block' }}>
                            {booking.bookingRef}
                          </strong>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            Date: {new Date(booking.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <div style={{ textAlign: 'right' }}>
                            <strong style={{ fontSize: '1.15rem', color: 'var(--text)' }}>₹{booking.total}</strong>
                            {booking.isSeniorCitizen && (
                              <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--success)', fontWeight: 600 }}>
                                👴 Senior Discount
                              </span>
                            )}
                          </div>
                          <span className={`badge ${booking.status === 'confirmed' ? 'badge-success' : 'badge-primary'}`} style={{ fontSize: '0.7rem' }}>
                            {booking.status}
                          </span>
                        </div>
                      </div>

                      {isExpanded && (
                        <div style={{
                          padding: '20px',
                          background: '#fafafa',
                          borderTop: '1px solid var(--border)'
                        }}>
                          <h4 style={{ fontSize: '0.9rem', color: 'var(--text)', marginBottom: '12px', fontWeight: 700 }}>
                            Tests Scheduled for Sample Collection:
                          </h4>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                            {items.map((item) => (
                              <div key={item.id} style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                background: '#fff',
                                padding: '10px 14px',
                                borderRadius: '8px',
                                border: '1px solid var(--border-light)',
                                fontSize: '0.85rem'
                              }}>
                                <span>{item.name}</span>
                                <strong style={{ color: 'var(--primary)' }}>₹{item.price}</strong>
                              </div>
                            ))}
                          </div>
                          <div style={{
                            fontSize: '0.8rem',
                            color: 'var(--text-muted)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px'
                          }}>
                            <div><span>Subtotal:</span> <span style={{ float: 'right' }}>₹{booking.subtotal}</span></div>
                            {booking.discount > 0 && (
                              <div><span>Senior Discount (15%):</span> <span style={{ float: 'right', color: 'var(--success)' }}>- ₹{booking.discount}</span></div>
                            )}
                            <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '8px', marginTop: '4px', fontWeight: 700, color: 'var(--text)' }}>
                              <span>Grand Total (Pay-at-Collection):</span> <span style={{ float: 'right', color: 'var(--primary)', fontSize: '1rem' }}>₹{booking.total}</span>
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

      <style jsx global>{`
        .profile-layout {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 40px;
        }
        @media (max-width: 900px) {
          .profile-layout {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
