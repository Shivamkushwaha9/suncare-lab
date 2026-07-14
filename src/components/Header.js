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
      <header className={`sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 transition-all duration-200 ${isScrolled ? 'shadow-md' : ''}`}>
        {/* Top bar info strip (Desktop Only) */}
        <div className="bg-primary-dark text-white text-xs py-2 hidden md:block">
          <div className="flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-4">
              <span>📞 <a href="tel:7021232009" className="hover:underline hover:text-accent-light">+91 7021232009</a> / <a href="tel:9167965019" className="hover:underline hover:text-accent-light">+91 9167965019</a></span>
              <span>📍 Thane West, Mumbai</span>
            </div>
            <div>
              <span>✉️ <a href="mailto:akshaty801@gmail.com" className="hover:underline hover:text-accent-light">akshaty801@gmail.com</a></span>
            </div>
          </div>
        </div>

        {/* Main Header Bar */}
        <div className="flex justify-between items-center px-4 sm:px-6 lg:px-8 h-18 max-w-7xl mx-auto py-3">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setIsMenuOpen(false)}>
            <Image
              src="/logo.jpg"
              alt="Suncare Laboratory Logo"
              width={44}
              height={44}
              className="border border-primary-light rounded-full object-cover shrink-0"
              priority
            />
            <div className="flex flex-col">
              <h1 className="font-heading font-extrabold text-primary text-lg leading-none tracking-wide">SUNCARE</h1>
              <p className="font-bold text-[9px] text-gray-500 tracking-[1.5px] mt-0.5 leading-none">LABORATORY</p>
            </div>
          </Link>

          {/* Navigation Links overlay (Mobile and Desktop responsive) */}
          <nav className={`fixed md:static top-[60px] md:top-auto left-0 right-0 bottom-0 bg-white/98 md:bg-transparent backdrop-blur-md md:backdrop-blur-none flex-col md:flex-row items-center justify-center md:justify-start gap-5 md:gap-2 z-40 p-10 md:p-0 transition-all duration-300 md:flex ${isMenuOpen ? 'flex' : 'hidden'}`}>
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`font-semibold text-gray-800 text-base md:text-sm px-6 py-2.5 md:px-3 md:py-1.5 rounded-md text-center hover:text-primary hover:bg-primary-light transition-all ${isActive ? 'text-primary bg-primary-light font-bold' : 'md:font-medium'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons: Cart, Profile & Hamburger */}
          <div className="flex items-center gap-3">
            {/* Cart Button */}
            <button onClick={openCart} className="flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-gray-200 bg-gray-50 hover:border-primary hover:bg-primary-light cursor-pointer transition-all" aria-label="Open Cart">
              <span className="text-lg">🛒</span>
              <span className="text-xs font-semibold text-gray-700">Cart</span>
              {itemCount > 0 && (
                <span className="bg-danger text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Profile/Admin Button */}
            <button
              onClick={handleProfileClick}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-1.5 border text-xs font-semibold rounded-full hover:bg-primary hover:text-white transition-all ${isLoggedIn ? 'border-primary text-primary bg-primary-light/50' : 'border-gray-200 text-gray-700'}`}
              aria-label="Profile"
            >
              <span>👤</span>
              <span>{isLoggedIn ? (isAdminUser ? 'Admin' : 'Profile') : 'Profile'}</span>
            </button>

            {/* Hamburger Icon */}
            <button
              className="flex flex-col justify-between w-5 h-3.5 bg-none border-none cursor-pointer p-0 z-50 md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`block w-full h-0.5 bg-gray-800 rounded-sm transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
              <span className={`block w-full h-0.5 bg-gray-800 rounded-sm transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block w-full h-0.5 bg-gray-800 rounded-sm transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Auth OTP Modal */}
      <OtpModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} isCheckout={false} />
    </>
  );
}
