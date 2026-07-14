import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand/About Col */}
          <div className="flex flex-col gap-4">
            <h3 className="font-heading font-extrabold text-white text-lg tracking-wide">SUNCARE LABORATORY</h3>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
              When Test Results Demand Accuracy. Suncare Laboratory is a leading diagnostic lab committed to providing high-quality, reliable, and timely healthcare testing.
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="inline-flex items-center justify-center px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-success/20 text-success">✓ Accurate</span>
              <span className="inline-flex items-center justify-center px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-success/20 text-success">✓ Reliable</span>
              <span className="inline-flex items-center justify-center px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-success/20 text-success">✓ Trusted</span>
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="flex flex-col gap-2 text-xs md:text-sm font-medium">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/tests" className="hover:text-accent transition-colors">Book Tests</Link></li>
              <li><Link href="/packages" className="hover:text-accent transition-colors">Health Packages</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact info Col */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">Contact Info</h4>
            <ul className="flex flex-col gap-3.5 text-xs md:text-sm font-medium">
              <li className="flex gap-2.5 items-start">
                <span className="text-lg">📞</span>
                <div>
                  <a href="tel:7021232009" className="hover:text-accent transition-colors block">+91 7021232009</a>
                  <a href="tel:9167965019" className="hover:text-accent transition-colors block mt-0.5">+91 9167965019</a>
                </div>
              </li>
              <li className="flex gap-2.5 items-center">
                <span className="text-lg">💬</span>
                <a href="https://wa.me/917021232009?text=Hi%20Suncare%20Lab" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                  WhatsApp Booking
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <span className="text-lg">✉️</span>
                <a href="mailto:akshaty801@gmail.com" className="hover:text-accent transition-colors">akshaty801@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Timings & Address Col */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">Our Location & Hours</h4>
            <ul className="flex flex-col gap-3.5 text-xs md:text-sm font-medium">
              <li className="flex gap-2.5 items-start">
                <span className="text-lg">📍</span>
                <div className="leading-relaxed">
                  Opposite Manah Sneh Hospital,
                  <br />
                  Sawarkar Nagar, Thane West,
                  <br />
                  Mumbai - 400606
                </div>
              </li>
              <li className="flex gap-2.5 items-start">
                <span className="text-lg">🕒</span>
                <div className="leading-relaxed">
                  <strong className="text-white block">Lab Timings:</strong>
                  Mon - Sat: 7:00 AM - 9:00 PM
                  <span className="block text-[11px] text-gray-400 mt-1 italic">12 Hours Fasting Required for Packages</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Trust Badges Bar */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 text-white">
              <span className="text-2xl">🛡️</span>
              <strong className="text-xs md:text-sm">Trusted Diagnostics</strong>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 text-white">
              <span className="text-2xl">🔬</span>
              <strong className="text-xs md:text-sm">Advanced Technology</strong>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 text-white">
              <span className="text-2xl">📋</span>
              <strong className="text-xs md:text-sm">Quality Assurance</strong>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 text-white">
              <span className="text-2xl">💖</span>
              <strong className="text-xs md:text-sm">Your Health Priority</strong>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-xs text-gray-500">
          <p>&copy; {currentYear} Suncare Laboratory. All Rights Reserved. Designed for maximum accuracy.</p>
        </div>
      </div>
    </footer>
  );
}
