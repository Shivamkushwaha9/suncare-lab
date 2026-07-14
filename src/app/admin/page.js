'use client';

import { useState, useEffect, useMemo, Fragment } from 'react';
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

  // Tabs: 'bookings' | 'home-bookings' | 'add-test' | 'add-package'
  const [activeTab, setActiveTab] = useState('bookings');

  // Test form states
  const [testForm, setTestForm] = useState({
    id: '',
    name: '',
    category: '',
    parameters: '',
    description: '',
    marketPrice: '',
    price: '',
    isNew: false,
    icon: '🔬'
  });
  const [testSubmitting, setTestSubmitting] = useState(false);

  // Package form states
  const [packageForm, setPackageForm] = useState({
    id: '',
    name: '',
    description: '',
    price: '',
    testsIncluded: '',
    fastingRequired: '12 Hours',
    icon: '🏥',
    popular: false
  });
  const [packageSubmitting, setPackageSubmitting] = useState(false);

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
    // Notify Header
    window.dispatchEvent(new Event('auth-change'));
    setIsAdmin(false);
    showToast('Logged out successfully', 'info');
    router.push('/');
  };

  // Filter logic for bookings (Shared between All Bookings and Home Collections tabs)
  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const patient = booking.patientName ? booking.patientName.toLowerCase() : '';
      const phoneNum = booking.phone || '';
      const ref = booking.bookingRef ? booking.bookingRef.toLowerCase() : '';
      const query = searchQuery.toLowerCase();

      const matchesSearch =
        patient.includes(query) ||
        phoneNum.includes(query) ||
        ref.includes(query) ||
        (booking.tests && booking.tests.some(t => t.name.toLowerCase().includes(query))) ||
        (booking.packages && booking.packages.some(p => p.name.toLowerCase().includes(query)));

      const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, searchQuery, statusFilter]);

  // Specific home bookings list filter
  const homeBookingsOnly = useMemo(() => {
    return filteredBookings.filter(b => b.isHomeCollection);
  }, [filteredBookings]);

  // Statistics calculations
  const stats = useMemo(() => {
    if (bookings.length === 0) return { total: 0, today: 0, revenue: 0 };
    const today = new Date().toDateString();
    
    return bookings.reduce((acc, curr) => {
      acc.total += 1;
      acc.revenue += curr.total || 0;
      
      const bookingDate = new Date(curr.createdAt).toDateString();
      if (bookingDate === today) {
        acc.today += 1;
      }
      
      return acc;
    }, { total: 0, today: 0, revenue: 0 });
  }, [bookings]);

  // Update booking status on DB
  const handleMarkAsDone = async (bookingRef) => {
    try {
      const res = await fetch('/api/bookings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingRef,
          status: 'completed',
          adminPhone: '1234567890'
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(`Booking ${bookingRef} marked as completed!`, 'success');
        fetchBookings(); // Refetch from DB to refresh data
      } else {
        showToast(data.message || 'Failed to update booking status.', 'error');
      }
    } catch (err) {
      showToast('Connection error. Please try again.', 'error');
    }
  };

  // CSV export
  const exportToCSV = (targetBookings) => {
    if (targetBookings.length === 0) {
      showToast('No bookings to export', 'error');
      return;
    }

    const headers = ['Booking Ref', 'Patient Name', 'Phone', 'Address/Collection', 'Home Visit', 'Senior Citizen', 'Tests/Packages', 'Subtotal (₹)', 'Discount (₹)', 'Total Paid (₹)', 'Booking Date', 'Status'];
    const rows = targetBookings.map((b) => {
      const itemsList = [
        ...(b.tests ? b.tests.map(t => t.name) : []),
        ...(b.packages ? b.packages.map(p => p.name) : [])
      ].join('; ');

      const collectionType = b.isHomeCollection ? (b.address ? b.address : 'Yes (No Address)') : 'At Lab';

      return [
        b.bookingRef,
        b.patientName,
        b.phone,
        collectionType,
        b.isHomeCollection ? 'Yes' : 'No',
        b.isSeniorCitizen ? 'Yes' : 'No',
        itemsList,
        b.subtotal || 0,
        b.discount || 0,
        b.total || 0,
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

  // Test form submit handler
  const handleTestSubmit = async (e) => {
    e.preventDefault();
    setTestSubmitting(true);

    try {
      const payload = {
        ...testForm,
        adminPhone: '1234567890'
      };

      const res = await fetch('/api/tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok && data.success) {
        showToast(`Test "${testForm.name}" added successfully!`, 'success');
        setTestForm({
          id: '',
          name: '',
          category: '',
          parameters: '',
          description: '',
          marketPrice: '',
          price: '',
          isNew: false,
          icon: '🔬'
        });
        setActiveTab('bookings');
        fetchBookings();
      } else {
        showToast(data.message || 'Failed to add test.', 'error');
      }
    } catch (err) {
      showToast('Connection error. Please try again.', 'error');
    } finally {
      setTestSubmitting(false);
    }
  };

  // Package form submit handler
  const handlePackageSubmit = async (e) => {
    e.preventDefault();
    setPackageSubmitting(true);

    try {
      const parsedTests = packageForm.testsIncluded
        .split(',')
        .map(t => t.trim())
        .filter(Boolean);

      const payload = {
        ...packageForm,
        testsIncluded: parsedTests,
        price: Number(packageForm.price),
        adminPhone: '1234567890'
      };

      const res = await fetch('/api/packages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok && data.success) {
        showToast(`Wellness package "${packageForm.name}" added!`, 'success');
        setPackageForm({
          id: '',
          name: '',
          description: '',
          price: '',
          testsIncluded: '',
          fastingRequired: '12 Hours',
          icon: '🏥',
          popular: false
        });
        setActiveTab('bookings');
        fetchBookings();
      } else {
        showToast(data.message || 'Failed to add package.', 'error');
      }
    } catch (err) {
      showToast('Connection error. Please try again.', 'error');
    } finally {
      setPackageSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-customBg">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="bg-customBg min-h-[85vh] flex justify-center items-center p-6">
        <div className="bg-white border border-gray-150 rounded-custom-lg p-8 w-full max-w-sm shadow-md text-center flex flex-col items-center">
          <span className="text-5xl block mb-4">⛔</span>
          <h2 className="font-heading font-extrabold text-danger text-lg mb-2">Access Denied</h2>
          <p className="text-gray-500 text-xs md:text-sm mb-6 leading-relaxed">
            This dashboard is restricted to administrator accounts only. Please verify your phone credentials.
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
    <div className="bg-customBg min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 text-left">
          <div>
            <h1 className="font-heading font-extrabold text-2xl md:text-3xl text-gray-800">Admin Control Center</h1>
            <p className="text-gray-500 text-xs md:text-sm mt-1">Manage diagnostic orders, tests menu, and wellness packages.</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-5 py-2.5 text-xs font-bold text-danger border-2 border-danger/30 hover:border-danger hover:bg-danger/5 rounded-full cursor-pointer transition-all bg-transparent"
          >
            Exit Admin Panel
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 text-left">
          <div className="bg-white border border-gray-150 rounded-custom-lg p-5 shadow-sm">
            <span className="text-xs uppercase font-extrabold text-gray-400 block tracking-wide">Total Bookings</span>
            <div className="flex items-baseline gap-2 mt-1.5">
              <span className="font-heading font-extrabold text-2xl md:text-3xl text-primary">{stats.total}</span>
              <span className="text-xs text-gray-400 font-bold">Orders Scheduled</span>
            </div>
          </div>
          
          <div className="bg-white border border-gray-150 rounded-custom-lg p-5 shadow-sm">
            <span className="text-xs uppercase font-extrabold text-gray-400 block tracking-wide">Today's Orders</span>
            <div className="flex items-baseline gap-2 mt-1.5">
              <span className="font-heading font-extrabold text-2xl md:text-3xl text-accent-dark">{stats.today}</span>
              <span className="text-xs text-gray-400 font-bold">New Registrations</span>
            </div>
          </div>

          <div className="bg-white border border-gray-150 rounded-custom-lg p-5 shadow-sm">
            <span className="text-xs uppercase font-extrabold text-gray-400 block tracking-wide">Estimated Revenue</span>
            <div className="flex items-baseline gap-2 mt-1.5">
              <span className="font-heading font-extrabold text-2xl md:text-3xl text-success">₹{stats.revenue}</span>
              <span className="text-xs text-gray-400 font-bold">Payable at collection</span>
            </div>
          </div>
        </div>

        {/* Tab Selection Row */}
        <div className="flex flex-wrap border-b border-gray-200 gap-4 mb-6">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`pb-3 text-xs md:text-sm font-bold border-b-2 px-2 cursor-pointer transition-all ${activeTab === 'bookings' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-primary'}`}
          >
            📋 All Bookings ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('home-bookings')}
            className={`pb-3 text-xs md:text-sm font-bold border-b-2 px-2 cursor-pointer transition-all ${activeTab === 'home-bookings' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-primary'}`}
          >
            🛵 Home Collections ({bookings.filter(b => b.isHomeCollection).length})
          </button>
          <button
            onClick={() => setActiveTab('add-test')}
            className={`pb-3 text-xs md:text-sm font-bold border-b-2 px-2 cursor-pointer transition-all ${activeTab === 'add-test' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-primary'}`}
          >
            🔬 Add New Blood Test
          </button>
          <button
            onClick={() => setActiveTab('add-package')}
            className={`pb-3 text-xs md:text-sm font-bold border-b-2 px-2 cursor-pointer transition-all ${activeTab === 'add-package' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-primary'}`}
          >
            🏥 Add Wellness Package
          </button>
        </div>

        {/* ==================================== TAB 1: ALL BOOKINGS LIST ==================================== */}
        {activeTab === 'bookings' && (
          <div className="flex flex-col gap-5">
            {/* Filter controls bar */}
            <div className="bg-white border border-gray-150 rounded-custom-lg p-4 shadow-sm flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                <input
                  type="text"
                  placeholder="Filter bookings by Name, Phone, Ref, or Test..."
                  className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="flex gap-3">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3.5 py-2 border border-gray-200 rounded-lg text-xs md:text-sm bg-white font-medium text-gray-700 focus:border-primary focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                </select>

                <button
                  onClick={() => exportToCSV(filteredBookings)}
                  className="px-4 py-2 text-xs md:text-sm font-bold text-primary border-2 border-primary/20 hover:border-primary hover:bg-primary-light/30 rounded-lg bg-transparent cursor-pointer transition-all"
                >
                  Export CSV
                </button>
              </div>
            </div>

            {/* Bookings Table list */}
            {error ? (
              <div className="bg-white border border-danger/10 p-6 rounded-custom-lg text-danger text-center shadow-sm font-semibold">
                ⚠️ {error}
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="bg-white border border-gray-150 p-12 rounded-custom-lg text-gray-500 text-center shadow-sm font-medium">
                📄 No bookings found matching search criteria.
              </div>
            ) : (
              <div className="bg-white border border-gray-150 rounded-custom-lg shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs md:text-sm">
                    <thead>
                      <tr className="bg-primary text-white font-heading">
                        <th className="px-5 py-4 text-white font-bold">Ref ID</th>
                        <th className="px-5 py-4 text-white font-bold">Patient Name</th>
                        <th className="px-5 py-4 text-white font-bold">Mobile Number</th>
                        <th className="px-5 py-4 text-white font-bold">Address / Collection</th>
                        <th className="px-5 py-4 text-white font-bold">Total Paid</th>
                        <th className="px-5 py-4 text-white font-bold">Booking Date</th>
                        <th className="px-5 py-4 text-white font-bold">Status</th>
                        <th className="px-5 py-4 text-white font-bold text-center">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredBookings.map((booking) => {
                        const isExpanded = expandedRow === booking.bookingRef;
                        const items = [
                          ...(booking.tests || []),
                          ...(booking.packages || [])
                        ];

                        const isHomeColl = booking.isHomeCollection;

                        return (
                          <Fragment key={booking.bookingRef}>
                            <tr
                              className={`cursor-pointer transition-all border-l-4 ${
                                isExpanded 
                                  ? 'bg-primary-light/25 border-l-primary' 
                                  : isHomeColl 
                                    ? 'bg-amber-50/50 hover:bg-amber-100/40 border-l-accent' 
                                    : 'bg-white hover:bg-gray-50/50 border-l-transparent'
                              }`}
                              onClick={() => toggleRow(booking.bookingRef)}
                            >
                              <td className="px-5 py-4 font-bold text-primary">{booking.bookingRef}</td>
                              <td className="px-5 py-4 font-medium text-gray-800">
                                {booking.patientName}{' '}
                                {booking.isSeniorCitizen && (
                                  <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-extrabold uppercase rounded bg-success/15 text-success ml-1.5">
                                    👴 SR
                                  </span>
                                )}
                              </td>
                              <td className="px-5 py-4 font-medium text-gray-500">+91 {booking.phone}</td>
                              
                              {/* Display Address / Lab Flag */}
                              <td className="px-5 py-4 font-semibold text-xs text-gray-600 max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap">
                                {isHomeColl && booking.address && booking.address.trim() ? (
                                  <span className="text-gray-800" title={booking.address}>🛵 {booking.address}</span>
                                ) : (
                                  <span className="text-gray-400 font-normal italic">🏫 At lab</span>
                                )}
                              </td>

                              <td className="px-5 py-4 font-extrabold text-primary">₹{booking.total}</td>
                              <td className="px-5 py-4 font-medium text-gray-400">{new Date(booking.createdAt).toLocaleDateString()}</td>
                              <td className="px-5 py-4">
                                <span className={`inline-flex items-center justify-center px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full ${booking.status === 'completed' ? 'bg-success/15 text-success' : 'bg-primary/15 text-primary'}`}>
                                  {booking.status}
                                </span>
                              </td>
                              <td className="px-5 py-4 text-center text-xs text-gray-500 font-semibold select-none">
                                {isExpanded ? '▲ Hide' : '▼ View'}
                              </td>
                            </tr>

                            {isExpanded && (
                              <tr className="bg-gray-50/50">
                                <td colSpan={8} className="px-6 py-6 border-b border-gray-150">
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                                    <div>
                                      <h4 className="text-primary-dark font-bold text-xs md:text-sm mb-3">
                                        Booked Tests & Packages ({items.length})
                                      </h4>
                                      <div className="flex flex-col gap-2">
                                        {items.map((item) => (
                                          <div key={item.id} className="flex justify-between bg-white px-3.5 py-2.5 border border-gray-100 rounded-lg text-xs">
                                            <span className="font-semibold text-gray-700">{item.name}</span>
                                            <strong className="text-primary">₹{item.price}</strong>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    <div className="md:border-l md:border-gray-200 md:pl-6">
                                      <h4 className="text-primary-dark font-bold text-xs md:text-sm mb-3">
                                        Booking Details & Metadata
                                      </h4>
                                      <div className="flex flex-col gap-2 text-xs text-gray-500">
                                        <div className="flex justify-between border-b border-gray-100 pb-1.5">
                                          <span>Created At:</span> 
                                          <span className="font-semibold text-gray-800">{new Date(booking.createdAt).toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-100 pb-1.5">
                                          <span>Patient Name:</span> 
                                          <span className="font-semibold text-gray-800">{booking.patientName}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-100 pb-1.5">
                                          <span>Contact Phone:</span> 
                                          <span className="font-semibold text-gray-800">+91 {booking.phone}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-100 pb-1.5">
                                          <span>Collection Address:</span> 
                                          <span className="font-semibold text-gray-800 text-right max-w-[200px] leading-tight block">
                                            {isHomeColl && booking.address && booking.address.trim() ? booking.address.trim() : 'At lab collection'}
                                          </span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-100 pb-1.5">
                                          <span>Method:</span> 
                                          <span className="font-semibold text-gray-800">{isHomeColl ? '🛵 Home Sample Collection' : '🏫 Lab Center Visit'}</span>
                                        </div>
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
                                        <div className="flex justify-between items-center text-gray-800 font-extrabold border-t border-gray-250 pt-2.5 mt-1 text-xs md:text-sm">
                                          <span>Total Payable:</span> 
                                          <span className="text-primary text-base font-extrabold">₹{booking.total}</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================== TAB 2: HOME COLLECTIONS ONLY ==================================== */}
        {activeTab === 'home-bookings' && (
          <div className="flex flex-col gap-5">
            {/* Filter controls bar */}
            <div className="bg-white border border-gray-150 rounded-custom-lg p-4 shadow-sm flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                <input
                  type="text"
                  placeholder="Filter Home Collections by Name, Phone, or Ref..."
                  className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="flex gap-3">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3.5 py-2 border border-gray-200 rounded-lg text-xs md:text-sm bg-white font-medium text-gray-700 focus:border-primary focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                </select>

                <button
                  onClick={() => exportToCSV(homeBookingsOnly)}
                  className="px-4 py-2 text-xs md:text-sm font-bold text-primary border-2 border-primary/20 hover:border-primary hover:bg-primary-light/30 rounded-lg bg-transparent cursor-pointer transition-all"
                >
                  Export CSV
                </button>
              </div>
            </div>

            {/* Bookings Table list */}
            {error ? (
              <div className="bg-white border border-danger/10 p-6 rounded-custom-lg text-danger text-center shadow-sm font-semibold">
                ⚠️ {error}
              </div>
            ) : homeBookingsOnly.length === 0 ? (
              <div className="bg-white border border-gray-150 p-12 rounded-custom-lg text-gray-500 text-center shadow-sm font-medium">
                📄 No Home Collection orders found.
              </div>
            ) : (
              <div className="bg-white border border-gray-150 rounded-custom-lg shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs md:text-sm">
                    <thead>
                      <tr className="bg-amber-600 text-white font-heading">
                        <th className="px-5 py-4 text-white font-bold">Ref ID</th>
                        <th className="px-5 py-4 text-white font-bold">Patient Name</th>
                        <th className="px-5 py-4 text-white font-bold">Mobile Number</th>
                        <th className="px-5 py-4 text-white font-bold">Collection Address</th>
                        <th className="px-5 py-4 text-white font-bold">Total Paid</th>
                        <th className="px-5 py-4 text-white font-bold">Booking Date</th>
                        <th className="px-5 py-4 text-white font-bold">Status</th>
                        <th className="px-5 py-4 text-white font-bold text-center">Action</th>
                        <th className="px-5 py-4 text-white font-bold text-center">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {homeBookingsOnly.map((booking) => {
                        const isExpanded = expandedRow === booking.bookingRef;
                        const items = [
                          ...(booking.tests || []),
                          ...(booking.packages || [])
                        ];

                        const isCompleted = booking.status === 'completed';

                        return (
                          <Fragment key={booking.bookingRef}>
                            <tr
                              className={`cursor-pointer transition-all border-l-4 ${
                                isExpanded 
                                  ? 'bg-primary-light/25 border-l-primary' 
                                  : isCompleted 
                                    ? 'bg-gray-50/50 hover:bg-gray-100/50 border-l-transparent text-gray-400' 
                                    : 'bg-amber-50/45 hover:bg-amber-100/35 border-l-accent'
                              }`}
                              onClick={() => toggleRow(booking.bookingRef)}
                            >
                              <td className="px-5 py-4 font-bold text-amber-700">{booking.bookingRef}</td>
                              <td className="px-5 py-4 font-medium text-gray-800">
                                {booking.patientName}{' '}
                                {booking.isSeniorCitizen && (
                                  <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-extrabold uppercase rounded bg-success/15 text-success ml-1.5">
                                    👴 SR
                                  </span>
                                )}
                              </td>
                              <td className="px-5 py-4 font-medium text-gray-500">+91 {booking.phone}</td>
                              
                              {/* Display Address (mandatory in home collection view) */}
                              <td className="px-5 py-4 font-semibold text-xs text-gray-800 max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap">
                                🛵 {booking.address || 'Address missing'}
                              </td>

                              <td className="px-5 py-4 font-extrabold text-amber-700">₹{booking.total}</td>
                              <td className="px-5 py-4 font-medium text-gray-400">{new Date(booking.createdAt).toLocaleDateString()}</td>
                              
                              <td className="px-5 py-4">
                                <span className={`inline-flex items-center justify-center px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full ${isCompleted ? 'bg-success/15 text-success' : 'bg-accent/15 text-accent-dark'}`}>
                                  {booking.status}
                                </span>
                              </td>

                              {/* Mark as Done action checkbox/button */}
                              <td className="px-5 py-4 text-center">
                                {isCompleted ? (
                                  <span className="text-success font-bold text-xs">Done ✓</span>
                                ) : (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation(); // Stop expansion toggle
                                      handleMarkAsDone(booking.bookingRef);
                                    }}
                                    className="px-3.5 py-1.5 text-[10px] font-extrabold text-white bg-success hover:bg-success/90 rounded shadow-sm border-none cursor-pointer transition-colors"
                                  >
                                    Done ✓
                                  </button>
                                )}
                              </td>

                              <td className="px-5 py-4 text-center text-xs text-gray-500 font-semibold select-none">
                                {isExpanded ? '▲ Hide' : '▼ View'}
                              </td>
                            </tr>

                            {isExpanded && (
                              <tr className="bg-gray-50/50">
                                <td colSpan={9} className="px-6 py-6 border-b border-gray-150">
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                                    <div>
                                      <h4 className="text-primary-dark font-bold text-xs md:text-sm mb-3">
                                        Booked Tests & Packages ({items.length})
                                      </h4>
                                      <div className="flex flex-col gap-2">
                                        {items.map((item) => (
                                          <div key={item.id} className="flex justify-between bg-white px-3.5 py-2.5 border border-gray-100 rounded-lg text-xs">
                                            <span className="font-semibold text-gray-700">{item.name}</span>
                                            <strong className="text-primary">₹{item.price}</strong>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    <div className="md:border-l md:border-gray-200 md:pl-6">
                                      <h4 className="text-primary-dark font-bold text-xs md:text-sm mb-3">
                                        Home Collection Details
                                      </h4>
                                      <div className="flex flex-col gap-2 text-xs text-gray-500">
                                        <div className="flex justify-between border-b border-gray-100 pb-1.5">
                                          <span>Created At:</span> 
                                          <span className="font-semibold text-gray-800">{new Date(booking.createdAt).toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-100 pb-1.5">
                                          <span>Patient Name:</span> 
                                          <span className="font-semibold text-gray-800">{booking.patientName}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-100 pb-1.5">
                                          <span>Contact Phone:</span> 
                                          <span className="font-semibold text-gray-800">+91 {booking.phone}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-100 pb-1.5">
                                          <span>Collection Address:</span> 
                                          <span className="font-bold text-gray-850 text-right max-w-[200px] leading-tight block">
                                            {booking.address ? booking.address.trim() : 'Address missing'}
                                          </span>
                                        </div>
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
                                        <div className="flex justify-between items-center text-gray-800 font-extrabold border-t border-gray-250 pt-2.5 mt-1 text-xs md:text-sm">
                                          <span>Total Payable:</span> 
                                          <span className="text-primary text-base font-extrabold">₹{booking.total}</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================== TAB 3: ADD TEST ==================================== */}
        {activeTab === 'add-test' && (
          <div className="bg-white border border-gray-150 rounded-custom-lg p-6 md:p-8 shadow-sm max-w-2xl mx-auto text-left">
            <h2 className="font-heading font-extrabold text-primary text-lg md:text-xl mb-1">🔬 Add New Blood Test</h2>
            <p className="text-gray-500 text-xs md:text-sm mb-6">Add a blood test dynamically to the lab menu database.</p>

            <form onSubmit={handleTestSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="testId">Unique ID (lowercase, e.g. glucose-fasting)</label>
                  <input
                    id="testId"
                    type="text"
                    placeholder="e.g. cbc"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={testForm.id}
                    onChange={(e) => setTestForm({ ...testForm, id: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="testName">Test Name</label>
                  <input
                    id="testName"
                    type="text"
                    placeholder="e.g. Complete Blood Count (CBC)"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={testForm.name}
                    onChange={(e) => setTestForm({ ...testForm, name: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="testCategory">Category</label>
                  <input
                    id="testCategory"
                    type="text"
                    placeholder="e.g. Blood Test, Diabetes, Liver Health"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={testForm.category}
                    onChange={(e) => setTestForm({ ...testForm, category: e.target.value })}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="testIcon">Emoji Icon</label>
                  <input
                    id="testIcon"
                    type="text"
                    placeholder="e.g. 🔬, 🩸, ❤️"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={testForm.icon}
                    onChange={(e) => setTestForm({ ...testForm, icon: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="marketPrice">Market Reference Price (₹)</label>
                  <input
                    id="marketPrice"
                    type="number"
                    placeholder="e.g. 300"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={testForm.marketPrice}
                    onChange={(e) => setTestForm({ ...testForm, marketPrice: e.target.value })}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="ourPrice">Our Discounted Price (₹)</label>
                  <input
                    id="ourPrice"
                    type="number"
                    placeholder="e.g. 150"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={testForm.price}
                    onChange={(e) => setTestForm({ ...testForm, price: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 bg-primary-light border border-primary/10 p-3 rounded-lg my-1">
                <input
                  id="testNew"
                  type="checkbox"
                  checked={testForm.isNew}
                  onChange={(e) => setTestForm({ ...testForm, isNew: e.target.checked })}
                  className="w-4 h-4 cursor-pointer accent-primary"
                />
                <label htmlFor="testNew" className="text-xs font-bold text-primary-dark cursor-pointer select-none">
                  Tag as <strong>"NEW"</strong> badge on listing card
                </label>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-700" htmlFor="testParams">Parameters Included (Comma separated list)</label>
                <textarea
                  id="testParams"
                  placeholder="e.g. Hemoglobin, RBC Count, Platelet Count, WBC Count"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                  value={testForm.parameters}
                  onChange={(e) => setTestForm({ ...testForm, parameters: e.target.value })}
                  rows={2}
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-700" htmlFor="testDesc">Description</label>
                <textarea
                  id="testDesc"
                  placeholder="Describe the diagnostic purpose of this blood test..."
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                  value={testForm.description}
                  onChange={(e) => setTestForm({ ...testForm, description: e.target.value })}
                  rows={3}
                  required
                />
              </div>

              <div className="flex gap-4 mt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 text-center text-xs md:text-sm font-bold text-white rounded-full bg-primary hover:bg-primary-dark shadow-md cursor-pointer transition-all border-none"
                  disabled={testSubmitting}
                >
                  {testSubmitting ? 'Creating test...' : 'Add Test to Database'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('bookings')}
                  className="px-6 py-3 text-xs md:text-sm font-bold text-gray-700 border-2 border-gray-200 hover:bg-gray-50 rounded-full cursor-pointer bg-transparent"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ==================================== TAB 4: ADD PACKAGE ==================================== */}
        {activeTab === 'add-package' && (
          <div className="bg-white border border-gray-150 rounded-custom-lg p-6 md:p-8 shadow-sm max-w-2xl mx-auto text-left">
            <h2 className="font-heading font-extrabold text-primary text-lg md:text-xl mb-1">🏥 Add Wellness Package</h2>
            <p className="text-gray-500 text-xs md:text-sm mb-6">Add a bundled health checkup package dynamically to the database.</p>

            <form onSubmit={handlePackageSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="pkgId">Unique ID (lowercase, e.g. basic-health-checkup)</label>
                  <input
                    id="pkgId"
                    type="text"
                    placeholder="e.g. cardiac-wellness"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={packageForm.id}
                    onChange={(e) => setPackageForm({ ...packageForm, id: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="pkgName">Package Name</label>
                  <input
                    id="pkgName"
                    type="text"
                    placeholder="e.g. Cardiac Wellness Package"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={packageForm.name}
                    onChange={(e) => setPackageForm({ ...packageForm, name: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="pkgPrice">Our Package Price (₹)</label>
                  <input
                    id="pkgPrice"
                    type="number"
                    placeholder="e.g. 1500"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={packageForm.price}
                    onChange={(e) => setPackageForm({ ...packageForm, price: e.target.value })}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="pkgFasting">Fasting Requirement</label>
                  <input
                    id="pkgFasting"
                    type="text"
                    placeholder="e.g. 12 Hours, 8 Hours, None"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={packageForm.fastingRequired}
                    onChange={(e) => setPackageForm({ ...packageForm, fastingRequired: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="pkgIcon">Emoji Icon</label>
                  <input
                    id="pkgIcon"
                    type="text"
                    placeholder="e.g. 🏥, ❤️, 👨‍⚕️"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={packageForm.icon}
                    onChange={(e) => setPackageForm({ ...packageForm, icon: e.target.value })}
                  />
                </div>
                <div className="flex items-center gap-2 bg-accent-light border border-accent/10 p-3.5 rounded-lg mt-5">
                  <input
                    id="pkgPopular"
                    type="checkbox"
                    checked={packageForm.popular}
                    onChange={(e) => setPackageForm({ ...packageForm, popular: e.target.checked })}
                    className="w-4 h-4 cursor-pointer accent-accent"
                  />
                  <label htmlFor="pkgPopular" className="text-xs font-bold text-accent-dark cursor-pointer select-none">
                    Tag as <strong>"POPULAR"</strong> badge on package card
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-700" htmlFor="pkgTests">Tests Included (Comma separated list)</label>
                <textarea
                  id="pkgTests"
                  placeholder="e.g. CBC, Liver Profile, Kidney Profile, Thyroid, Lipid Profile, Sugar"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                  value={packageForm.testsIncluded}
                  onChange={(e) => setPackageForm({ ...packageForm, testsIncluded: e.target.value })}
                  rows={3}
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-700" htmlFor="pkgDesc">Description</label>
                <textarea
                  id="pkgDesc"
                  placeholder="Summarize the wellness goals of this health package bundle..."
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                  value={packageForm.description}
                  onChange={(e) => setPackageForm({ ...packageForm, description: e.target.value })}
                  rows={3}
                  required
                />
              </div>

              <div className="flex gap-4 mt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 text-center text-xs md:text-sm font-bold text-white rounded-full bg-primary hover:bg-primary-dark shadow-md cursor-pointer transition-all border-none"
                  disabled={packageSubmitting}
                >
                  {packageSubmitting ? 'Creating package...' : 'Add Package to Database'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('bookings')}
                  className="px-6 py-3 text-xs md:text-sm font-bold text-gray-700 border-2 border-gray-200 hover:bg-gray-50 rounded-full cursor-pointer bg-transparent"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
