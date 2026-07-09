'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/components/Toast';

export default function AdminPage() {
  const router = useRouter();
  const { showToast } = useToast();
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedRow, setExpandedRow] = useState(null);

  // Authentication check
  useEffect(() => {
    const adminSession = localStorage.getItem('isAdmin');
    if (adminSession === 'true') {
      setIsAdmin(true);
      fetchBookings();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/bookings?adminPhone=1234567890');
      const data = await res.json();
      if (res.ok && data.success) {
        setBookings(data.bookings);
      } else {
        setError(data.message || 'Failed to load bookings.');
      }
    } catch (err) {
      setError('Network error. Could not connect to database.');
    } finally {
      setLoading(false);
    }
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('userPhone');
    localStorage.removeItem('userName');
    // Dispatch auth change event to notify Header
    window.dispatchEvent(new Event('auth-change'));
    setIsAdmin(false);
    showToast('Logged out successfully', 'info');
    router.push('/');
  };

  // Filter logic
  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesSearch =
        booking.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.phone.includes(searchQuery) ||
        booking.bookingRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.tests.some(t => t.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        booking.packages.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, searchQuery, statusFilter]);

  // Statistics calculations
  const stats = useMemo(() => {
    if (bookings.length === 0) return { total: 0, today: 0, revenue: 0 };
    
    const today = new Date().toDateString();
    
    return bookings.reduce((acc, curr) => {
      acc.total += 1;
      acc.revenue += curr.total;
      
      const bookingDate = new Date(curr.createdAt).toDateString();
      if (bookingDate === today) {
        acc.today += 1;
      }
      
      return acc;
    }, { total: 0, today: 0, revenue: 0 });
  }, [bookings]);

  // CSV export
  const exportToCSV = () => {
    if (filteredBookings.length === 0) {
      showToast('No bookings to export', 'error');
      return;
    }

    const headers = ['Booking Ref', 'Patient Name', 'Phone', 'Senior Citizen', 'Tests/Packages', 'Subtotal (₹)', 'Discount (₹)', 'Total Paid (₹)', 'Booking Date', 'Status'];
    const rows = filteredBookings.map((b) => {
      const itemsList = [
        ...b.tests.map(t => t.name),
        ...b.packages.map(p => p.name)
      ].join('; ');

      return [
        b.bookingRef,
        b.patientName,
        b.phone,
        b.isSeniorCitizen ? 'Yes' : 'No',
        itemsList,
        b.subtotal,
        b.discount,
        b.total,
        new Date(b.createdAt).toLocaleString(),
        b.status
      ];
    });

    const csvContent = [
      headers.join(','),
      ...rows.map(e => e.map(val => `"${val}"`).join(','))
    ].join('\n');

    navigator.clipboard.writeText(csvContent);
    showToast('Bookings copied to clipboard as CSV format!', 'success');
  };

  // Toggle row expansion
  const toggleRow = (ref) => {
    setExpandedRow(expandedRow === ref ? null : ref);
  };

  // Access Denied Screen
  if (!isAdmin) {
    if (loading) {
      return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
          <div className="spinner" style={{ width: '40px', height: '40px', border: '4px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        </div>
      );
    }
    return (
      <div style={{ background: 'var(--bg)', minHeight: '80vh', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '24px' }}>
        <div className="card" style={{ maxWidth: '400px', width: '100%', textAlign: 'center', padding: '40px 24px' }}>
          <span style={{ fontSize: '4rem', display: 'block', marginBottom: '16px' }}>🔒</span>
          <h2 className="heading-font" style={{ color: 'var(--danger)', marginBottom: '8px' }}>Access Denied</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
            This dashboard is only accessible to laboratory administrators. Please verify your phone number to gain access.
          </p>
          <button onClick={() => router.push('/')} className="btn btn-primary" style={{ width: '100%', borderRadius: '30px' }}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '90vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }}>
          <div>
            <span className="badge badge-accent">Admin Console</span>
            <h1 className="heading-font" style={{ fontSize: '2.2rem', color: 'var(--text)', marginTop: '8px' }}>
              Suncare Booking Dashboard
            </h1>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={fetchBookings} className="btn btn-outline" style={{ borderRadius: '20px', padding: '8px 16px' }}>
              🔄 Refresh
            </button>
            <button onClick={handleLogout} className="btn btn-danger" style={{ borderRadius: '20px', padding: '8px 16px' }}>
              Logout
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '24px',
          marginBottom: '40px'
        }}>
          {/* Card 1 */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderLeft: '4px solid var(--primary)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Bookings</span>
            <strong style={{ fontSize: '2rem', color: 'var(--primary)' }}>{stats.total}</strong>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>All time records</span>
          </div>

          {/* Card 2 */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderLeft: '4px solid var(--accent)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Today's Bookings</span>
            <strong style={{ fontSize: '2rem', color: 'var(--accent-dark)' }}>{stats.today}</strong>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Scheduled for collection today</span>
          </div>

          {/* Card 3 */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderLeft: '4px solid var(--success)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Estimated Revenue</span>
            <strong style={{ fontSize: '2rem', color: 'var(--success)' }}>₹{stats.revenue}</strong>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Unpaid/Pay-at-Collection basis</span>
          </div>
        </div>

        {/* Filter bar */}
        <div style={{
          background: '#fff',
          padding: '20px 24px',
          borderRadius: '12px',
          boxShadow: 'var(--shadow-sm)',
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          <div style={{ flex: 1, minWidth: '260px' }}>
            <input
              type="text"
              placeholder="Search by Patient name, Phone number, or Test name..."
              className="form-input"
              style={{ borderRadius: '30px' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <select
              className="form-select"
              style={{ borderRadius: '30px', paddingRight: '32px', minWidth: '150px' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Bookings</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>

            <button onClick={exportToCSV} className="btn btn-outline" style={{ borderRadius: '30px', padding: '10px 20px' }}>
              📥 Export CSV
            </button>
          </div>
        </div>

        {/* Bookings Table */}
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
            <div className="spinner" style={{ width: '40px', height: '40px', border: '4px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          </div>
        ) : error ? (
          <div style={{ padding: '30px', background: '#fff', borderRadius: '12px', color: 'var(--danger)', textAlign: 'center' }}>
            ⚠️ {error}
          </div>
        ) : filteredBookings.length === 0 ? (
          <div style={{ padding: '60px', background: '#fff', borderRadius: '12px', textAlign: 'center', color: 'var(--text-muted)' }}>
            📄 No bookings found matching search criteria.
          </div>
        ) : (
          <div style={{
            background: '#fff',
            borderRadius: '12px',
            boxShadow: 'var(--shadow-sm)',
            overflow: 'hidden'
          }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                textAlign: 'left',
                fontSize: '0.9rem'
              }}>
                <thead>
                  <tr style={{ background: 'var(--primary)', color: '#fff' }}>
                    <th style={{ padding: '16px 20px', color: '#fff' }}>Ref ID</th>
                    <th style={{ padding: '16px 20px', color: '#fff' }}>Patient Name</th>
                    <th style={{ padding: '16px 20px', color: '#fff' }}>Mobile Number</th>
                    <th style={{ padding: '16px 20px', color: '#fff' }}>Total Paid</th>
                    <th style={{ padding: '16px 20px', color: '#fff' }}>Booking Date</th>
                    <th style={{ padding: '16px 20px', color: '#fff' }}>Status</th>
                    <th style={{ padding: '16px 20px', color: '#fff', textAlign: 'center' }}>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((booking) => {
                    const isExpanded = expandedRow === booking.bookingRef;
                    const items = [...booking.tests, ...booking.packages];

                    return (
                      <>
                        <tr
                          key={booking.bookingRef}
                          style={{
                            borderBottom: '1px solid var(--border)',
                            cursor: 'pointer',
                            background: isExpanded ? 'var(--primary-light)' : 'transparent',
                            transition: 'background 0.2s'
                          }}
                          onClick={() => toggleRow(booking.bookingRef)}
                        >
                          <td style={{ padding: '16px 20px', fontWeight: 700 }}>{booking.bookingRef}</td>
                          <td style={{ padding: '16px 20px' }}>
                            {booking.patientName}{' '}
                            {booking.isSeniorCitizen && (
                              <span className="badge badge-success" style={{ fontSize: '0.6rem', padding: '2px 6px', marginLeft: '6px' }}>👴 SENIOR</span>
                            )}
                          </td>
                          <td style={{ padding: '16px 20px' }}>+91 {booking.phone}</td>
                          <td style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--primary)' }}>₹{booking.total}</td>
                          <td style={{ padding: '16px 20px' }}>{new Date(booking.createdAt).toLocaleDateString()}</td>
                          <td style={{ padding: '16px 20px' }}>
                            <span className={`badge ${booking.status === 'confirmed' ? 'badge-success' : 'badge-primary'}`} style={{ fontSize: '0.7rem' }}>
                              {booking.status}
                            </span>
                          </td>
                          <td style={{ padding: '16px 20px', textAlign: 'center' }}>
                            <span style={{ fontSize: '0.8rem' }}>{isExpanded ? '▲ Hide' : '▼ View'}</span>
                          </td>
                        </tr>

                        {isExpanded && (
                          <tr style={{ background: '#FAFBFD' }}>
                            <td colSpan={7} style={{ padding: '24px 32px', borderBottom: '1px solid var(--border)' }}>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                                <div>
                                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-dark)', marginBottom: '12px' }}>
                                    Booked Tests & Packages ({items.length})
                                  </h4>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    {items.map((item) => (
                                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: '#fff', border: '1px solid var(--border)', borderRadius: '6px', fontSize: '0.85rem' }}>
                                        <span>{item.name}</span>
                                        <strong style={{ color: 'var(--primary)' }}>₹{item.price}</strong>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: '30px' }}>
                                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-dark)', marginBottom: '12px' }}>
                                    Booking Metadata
                                  </h4>
                                  <div style={{ fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    <div><span style={{ color: 'var(--text-muted)' }}>Created At:</span> <span style={{ float: 'right' }}>{new Date(booking.createdAt).toLocaleString()}</span></div>
                                    <div><span style={{ color: 'var(--text-muted)' }}>Patient Name:</span> <span style={{ float: 'right' }}>{booking.patientName}</span></div>
                                    <div><span style={{ color: 'var(--text-muted)' }}>Contact Phone:</span> <span style={{ float: 'right' }}>+91 {booking.phone}</span></div>
                                    <div><span style={{ color: 'var(--text-muted)' }}>Subtotal:</span> <span style={{ float: 'right' }}>₹{booking.subtotal}</span></div>
                                    <div><span style={{ color: 'var(--text-muted)' }}>Discount (15% Senior):</span> <span style={{ float: 'right', color: 'var(--success)' }}>- ₹{booking.discount}</span></div>
                                    <div style={{ borderTop: '1px solid var(--border)', marginTop: '8px', paddingTop: '8px', fontWeight: 700 }}><span style={{ color: 'var(--text)' }}>Total Revenue Collected:</span> <span style={{ float: 'right', color: 'var(--primary)' }}>₹{booking.total}</span></div>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      
      <style jsx global>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          td, th {
            padding: 12px 10px !important;
            font-size: 0.8rem !important;
          }
        }
      `}</style>
    </div>
  );
}
