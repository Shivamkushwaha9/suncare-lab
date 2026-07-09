import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Brand/About Col */}
        <div className="footer-brand">
          <h3 className="heading-font" style={{ color: '#fff' }}>SUNCARE LABORATORY</h3>
          <p>
            When Test Results Demand Accuracy. Suncare Laboratory is a leading diagnostic lab committed to providing high-quality, reliable, and timely healthcare testing.
          </p>
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
            <span className="badge badge-success">✓ Accurate</span>
            <span className="badge badge-success">✓ Reliable</span>
            <span className="badge badge-success">✓ Trusted</span>
          </div>
        </div>

        {/* Quick Links Col */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/tests">Book Tests</Link></li>
            <li><Link href="/packages">Health Packages</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact info Col */}
        <div className="footer-col">
          <h4>Contact Info</h4>
          <ul>
            <li className="footer-contact-item">
              <span className="footer-contact-icon">📞</span>
              <div>
                <a href="tel:7021232009">+91 7021232009</a>
                <br />
                <a href="tel:9167965019">+91 9167965019</a>
              </div>
            </li>
            <li className="footer-contact-item">
              <span className="footer-contact-icon">💬</span>
              <div>
                <a href="https://wa.me/917021232009?text=Hi%20Suncare%20Lab" target="_blank" rel="noopener noreferrer">
                  WhatsApp Booking
                </a>
              </div>
            </li>
            <li className="footer-contact-item">
              <span className="footer-contact-icon">✉️</span>
              <div>
                <a href="mailto:akshaty801@gmail.com">akshaty801@gmail.com</a>
              </div>
            </li>
          </ul>
        </div>

        {/* Timings & Address Col */}
        <div className="footer-col">
          <h4>Our Location & Hours</h4>
          <ul>
            <li className="footer-contact-item">
              <span className="footer-contact-icon">📍</span>
              <div>
                Opposite Manah Sneh Hospital,
                <br />
                Sawarkar Nagar, Thane West,
                <br />
                Mumbai - 400606
              </div>
            </li>
            <li className="footer-contact-item">
              <span className="footer-contact-icon">🕒</span>
              <div>
                <strong>Lab Timings:</strong>
                <br />
                Mon - Sat: 7:00 AM - 9:00 PM
                <br />
                12 Hours Fasting Required for Packages
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Trust Badges Bar */}
      <div className="container" style={{ marginTop: '40px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '30px' }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-around',
          alignItems: 'center',
          gap: '20px',
          textAlign: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff' }}>
            <span style={{ fontSize: '1.5rem' }}>🛡️</span>
            <div>
              <strong style={{ display: 'block', fontSize: '0.85rem' }}>Trusted Diagnostics</strong>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff' }}>
            <span style={{ fontSize: '1.5rem' }}>🔬</span>
            <div>
              <strong style={{ display: 'block', fontSize: '0.85rem' }}>Advanced Technology</strong>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff' }}>
            <span style={{ fontSize: '1.5rem' }}>📋</span>
            <div>
              <strong style={{ display: 'block', fontSize: '0.85rem' }}>Quality Assurance</strong>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff' }}>
            <span style={{ fontSize: '1.5rem' }}>💖</span>
            <div>
              <strong style={{ display: 'block', fontSize: '0.85rem' }}>Your Health, Our Priority</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>&copy; {currentYear} Suncare Laboratory. All Rights Reserved. Designed for maximum accuracy.</p>
      </div>
    </footer>
  );
}
