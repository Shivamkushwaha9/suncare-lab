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
    <div className="bg-customBg min-h-[80vh] py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center mb-8 md:mb-12">
          <span className="inline-flex items-center justify-center px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-primary-light text-primary tracking-wide">
            Get In Touch
          </span>
          <h1 className="font-heading font-extrabold text-2xl md:text-4xl text-gray-800 mt-2">
            Contact Suncare Laboratory
          </h1>
          <p className="text-gray-500 text-sm md:text-base mt-2.5 max-w-xl mx-auto">
            Reach out for lab test bookings, package inquiries, or report questions. We are here to help.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 md:mb-16">
          {/* Card 1 */}
          <div className="bg-white border border-gray-150 rounded-custom-lg p-5 shadow-sm flex gap-4 items-center text-left">
            <span className="text-4xl shrink-0">📞</span>
            <div>
              <h3 className="font-heading font-bold text-gray-800 text-sm md:text-base">Call for Booking</h3>
              <p className="text-gray-500 text-xs md:text-sm mt-1 leading-normal">
                <a href="tel:7021232009" className="hover:text-primary transition-colors block">+91 7021232009</a>
                <a href="tel:9167965019" className="hover:text-primary transition-colors block mt-0.5">+91 9167965019</a>
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-gray-150 rounded-custom-lg p-5 shadow-sm flex gap-4 items-center text-left">
            <span className="text-4xl shrink-0">💬</span>
            <div>
              <h3 className="font-heading font-bold text-gray-800 text-sm md:text-base">WhatsApp Booking</h3>
              <p className="text-gray-500 text-xs md:text-sm mt-1 leading-normal">
                <a href="https://wa.me/917021232009?text=Hi%20Suncare%20Lab" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors block font-semibold text-success">
                  +91 7021232009
                </a>
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-gray-150 rounded-custom-lg p-5 shadow-sm flex gap-4 items-center text-left">
            <span className="text-4xl shrink-0">✉️</span>
            <div>
              <h3 className="font-heading font-bold text-gray-800 text-sm md:text-base">Email Address</h3>
              <p className="text-gray-500 text-xs md:text-sm mt-1 leading-normal">
                <a href="mailto:akshaty801@gmail.com" className="hover:text-primary transition-colors block">
                  akshaty801@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Form and Map Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Form Side */}
          <ScrollReveal direction="left">
            <div className="bg-white p-6 md:p-8 rounded-custom-lg shadow-sm border border-gray-100 flex flex-col justify-between h-full">
              <h3 className="font-heading font-extrabold text-lg md:text-xl text-gray-800 mb-6 text-left">
                Send Us a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="phone">Mobile Number</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="Enter 10-digit number"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    maxLength={10}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                    required
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="email">Email Address (Optional)</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter email address"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="msg">Message / Inquiry</label>
                  <textarea
                    id="msg"
                    placeholder="Describe your inquiry..."
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 bg-white"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 text-center text-xs md:text-sm font-bold text-white rounded-full bg-primary hover:bg-primary-dark shadow-md cursor-pointer transition-all border-none mt-2"
                  disabled={loading}
                >
                  {loading ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>
            </div>
          </ScrollReveal>

          {/* Map Side */}
          <ScrollReveal direction="right">
            <div className="bg-white p-6 md:p-8 rounded-custom-lg shadow-sm border border-gray-100 flex flex-col h-full text-left">
              <h3 className="font-heading font-extrabold text-lg md:text-xl text-gray-800 mb-2">
                Our Laboratory Location
              </h3>
              <p className="text-xs md:text-sm text-gray-500 mb-4 leading-normal">
                📍 Opposite Manah Sneh Hospital, Sawarkar Nagar, Thane West, Mumbai - 400606
              </p>
              
              <div className="flex-1 min-h-[300px] md:min-h-0 rounded-custom overflow-hidden border border-gray-150 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.10656093666!2d72.9619124!3d19.2014167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b93df2350a4b%3A0xe54d8b5a1e649069!2sSavarkar%20Nagar%2C%20Thane%20West%2C%20Thane%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1719912000000!5m2!1sen!2sin"
                  className="absolute inset-0 w-full h-full"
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
