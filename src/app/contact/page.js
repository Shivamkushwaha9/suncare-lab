'use client';

import { useState } from 'react';
import { useToast } from '@/components/Toast';
import ScrollReveal from '@/components/ScrollReveal';

export default function ContactPage() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate contact message submittal
    setTimeout(() => {
      showToast('Thank you for contacting us! We will get back to you shortly.', 'success');
      setFormData({ name: '', phone: '', email: '', message: '' });
      setLoading(false);
    }, 1000);
  };

  return (
    <div style={{ background: 'var(--bg)', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Page Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="badge badge-primary">Get In Touch</span>
          <h1 className="heading-font" style={{ fontSize: '2.5rem', color: 'var(--text)', marginTop: '8px' }}>
            Contact Suncare Laboratory
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px', maxWidth: '600px', marginInline: 'auto' }}>
            Reach out for lab test bookings, package inquiries, or report questions. We are here to help.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '48px'
        }}>
          {/* Card 1 */}
          <div className="card" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <span style={{ fontSize: '2.5rem' }}>📞</span>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Call for Booking</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                <a href="tel:7021232009">+91 7021232009</a>
                <br />
                <a href="tel:9167965019">+91 9167965019</a>
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="card" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <span style={{ fontSize: '2.5rem' }}>💬</span>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>WhatsApp Booking</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                <a href="https://wa.me/917021232009?text=Hi%20Suncare%20Lab" target="_blank" rel="noopener noreferrer">
                  +91 7021232009
                </a>
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="card" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <span style={{ fontSize: '2.5rem' }}>✉️</span>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Email Address</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                <a href="mailto:akshaty801@gmail.com">akshaty801@gmail.com</a>
              </p>
            </div>
          </div>
        </div>

        {/* Form and Map Grid */}
        <div className="responsive-grid-2">
          
          {/* Form Side */}
          <ScrollReveal direction="left">
            <div style={{
              background: '#fff',
              padding: '32px',
              borderRadius: '16px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <h3 className="heading-font" style={{ fontSize: '1.4rem', color: 'var(--text)', marginBottom: '24px' }}>
                Send Us a Message
              </h3>
              
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    className="form-input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Mobile Number</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="Enter 10-digit number"
                    className="form-input"
                    maxLength={10}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address (Optional)</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter email address"
                    className="form-input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="msg">Message / Inquiry</label>
                  <textarea
                    id="msg"
                    placeholder="Describe your inquiry..."
                    className="form-textarea"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '14px', borderRadius: '30px', marginTop: '8px' }}
                  disabled={loading}
                >
                  {loading ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>
            </div>
          </ScrollReveal>

          {/* Map Side */}
          <ScrollReveal direction="right">
            <div style={{
              background: '#fff',
              padding: '32px',
              borderRadius: '16px',
              boxShadow: 'var(--shadow-sm)',
              height: '100%',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <h3 className="heading-font" style={{ fontSize: '1.4rem', color: 'var(--text)', marginBottom: '12px' }}>
                Our Laboratory Location
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
                📍 Opposite Manah Sneh Hospital, Sawarkar Nagar, Thane West, Mumbai - 400606
              </p>
              
              <div style={{
                flex: 1,
                minHeight: '300px',
                borderRadius: '12px',
                overflow: 'hidden',
                position: 'relative',
                border: '1px solid var(--border)'
              }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.10656093666!2d72.9619124!3d19.2014167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b93df2350a4b%3A0xe54d8b5a1e649069!2sSavarkar%20Nagar%2C%20Thane%20West%2C%20Thane%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1719912000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Suncare Laboratory Location Map"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

    </div>
  );
}
