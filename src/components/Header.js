'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import OtpModal from './OtpModal';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, openCart } = useCart();
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Auth states
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    const checkAuth = () => {
      const storedPhone = localStorage.getItem('userPhone');
      const storedAdmin = localStorage.getItem('isAdmin') === 'true';
      
      if (storedPhone) {
        setIsLoggedIn(true);
        setIsAdminUser(storedAdmin);
      } else {
        setIsLoggedIn(false);
        setIsAdminUser(false);
      }
    };

    checkAuth();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('auth-change', checkAuth);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('auth-change', checkAuth);
    };
  }, []);

  const handleProfileClick = () => {
    setIsMenuOpen(false);
    if (isLoggedIn) {
      if (isAdminUser) {
        router.push('/admin');
      } else {
        router.push('/profile');
      }
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Tests', path: '/tests' },
    { name: 'Packages', path: '/packages' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
        {/* Top bar */}
        <div className="header-top">
          <div className="header-top-content">
            <div className="header-top-item">
              <span>📞 Call Us: </span>
              <a href="tel:7021232009">+91 7021232009</a> / <a href="tel:9167965019">+91 9167965019</a>
            </div>
            <div className="header-top-item">
              <span>📍 Thane West, Mumbai</span>
            </div>
            <div className="header-top-item">
              <span>✉️ akshaty801@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <div className="header-main">
          <Link href="/" className="header-logo" onClick={() => setIsMenuOpen(false)}>
            <Image
              src="/logo.jpg"
              alt="Suncare Laboratory Logo"
              width={48}
              height={48}
              className="header-logo-img"
              priority
            />
            <div className="header-logo-text">
              <h1 className="heading-font">SUNCARE</h1>
              <p>LABORATORY</p>
            </div>
          </Link>

          {/* Nav Links */}
          <nav className={`header-nav ${isMenuOpen ? 'open' : ''}`}>
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`header-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons: Cart & Profile only */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Cart Button */}
            <button onClick={openCart} className="header-cart-btn" aria-label="Open Cart">
              <span>🛒</span>
              <span className="desk-only">Cart</span>
              {itemCount > 0 && <span className="header-cart-count">{itemCount}</span>}
            </button>

            {/* Profile Button (Dynamic based on login status) */}
            <button
              onClick={handleProfileClick}
              className="btn btn-outline btn-sm"
              style={{
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                borderColor: isLoggedIn ? 'var(--primary)' : 'var(--border)'
              }}
              aria-label="Profile"
            >
              <span>👤</span>
              <span>{isLoggedIn ? (isAdminUser ? 'Admin' : 'Profile') : 'Profile'}</span>
            </button>

            {/* Mobile hamburger menu toggle */}
            <button
              className="header-mobile-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <span style={{ transform: isMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></span>
              <span style={{ opacity: isMenuOpen ? 0 : 1 }}></span>
              <span style={{ transform: isMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Auth OTP Modal */}
      <OtpModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} isCheckout={false} />
    </>
  );
}
