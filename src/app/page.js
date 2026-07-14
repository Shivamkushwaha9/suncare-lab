'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { whyChooseUs } from '@/lib/data';
import TestCard from '@/components/TestCard';
import PackageCard from '@/components/PackageCard';
import CounterSection from '@/components/CounterSection';
import HomeCollection from '@/components/HomeCollection';
import SeniorDiscount from '@/components/SeniorDiscount';
import ScrollReveal from '@/components/ScrollReveal';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/Toast';

export default function Home() {
  const { addToCart, openCart } = useCart();
  const { showToast } = useToast();
  
  const [tests, setTests] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const loadDynamicData = async () => {
      try {
        const [testsRes, pkgsRes] = await Promise.all([
          fetch('/api/tests'),
          fetch('/api/packages')
        ]);
        const testsData = await testsRes.json();
        const pkgsData = await pkgsRes.json();
        
        if (testsData.success) {
          setTests(testsData.tests);
        }
        if (pkgsData.success) {
          setPackages(pkgsData.packages);
        }
      } catch (err) {
        console.error('Error fetching dynamic tests/packages:', err);
      } finally {
        setLoadingData(false);
      }
    };
    loadDynamicData();
  }, []);

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.trim() === '') {
      setSearchResults([]);
      return;
    }

    const filtered = tests.filter((test) =>
      test.name.toLowerCase().includes(query.toLowerCase()) ||
      test.category.toLowerCase().includes(query.toLowerCase()) ||
      test.parameters.some((p) => p.toLowerCase().includes(query.toLowerCase()))
    );
    setSearchResults(filtered.slice(0, 5));
  };

  const handleSearchSelect = (test) => {
    addToCart({
      id: test.id,
      name: test.name,
      price: test.price,
      type: 'test'
    });
    showToast(`${test.name} added to cart`, 'success');
    setSearchQuery('');
    setSearchResults([]);
    openCart();
  };

  // Popular tests to display (e.g. CBC, Lipid, Liver, HbA1c, Thyroid)
  const popularTests = tests.filter(t => ['cbc', 'lipid', 'liver', 'hba1c', 'thyroid'].includes(t.id));
  const fullBodyPackage = packages.find(p => p.id === 'full-body');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0056B8] via-[#003D82] to-[#002255] text-white py-12 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 md:gap-16">
          
          {/* Hero text side (7/12 width on large screens) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-bold text-white mb-6">
              <span>🌟</span>
              <span>Accurate • Reliable • Trusted Diagnostics</span>
            </div>
            
            <h2 className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl leading-tight mb-4">
              When Test Results Demand Accuracy
            </h2>
            
            <p className="text-white/90 text-sm sm:text-base md:text-lg mb-8 max-w-xl leading-relaxed">
              Thane's trusted diagnostic partner. Get accurate blood tests & full body checkup packages from the comfort of your home with free sample collection.
            </p>

            {/* Test Search Bar (collapses to column on mobile) */}
            <div className="relative w-full max-w-lg mb-8">
              <div className="flex flex-col sm:flex-row bg-white rounded-xl sm:rounded-full p-1.5 shadow-lg gap-2">
                <input
                  type="text"
                  placeholder="Search blood tests (e.g., CBC, Sugar)..."
                  className="flex-1 px-4 py-3 bg-transparent border-none text-gray-800 text-sm focus:outline-none"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                <button className="px-6 py-3 font-semibold text-white bg-accent hover:bg-accent-dark rounded-xl sm:rounded-full transition-all text-xs md:text-sm shadow-sm border-none cursor-pointer">
                  🔍 Search
                </button>
              </div>

              {/* Search dropdown results list */}
              {searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white rounded-custom border border-gray-200 shadow-2xl z-40 overflow-hidden mt-2 text-left animate-scale-in">
                  {searchResults.map((test) => (
                    <div
                      key={test.id}
                      onClick={() => handleSearchSelect(test)}
                      className="flex justify-between items-center px-5 py-3.5 border-b border-gray-100 hover:bg-primary-light cursor-pointer transition-colors"
                    >
                      <div>
                        <strong className="block text-sm text-gray-800 font-bold">{test.name}</strong>
                        <span className="text-[10px] uppercase font-bold text-gray-400">{test.category}</span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-bold text-primary text-sm">₹{test.price}</span>
                        <span className="inline-flex items-center justify-center px-2.5 py-1 text-[9px] font-bold rounded-md bg-success-light text-success">
                          + Book
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Hero Quick CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link 
                href="/tests" 
                className="inline-flex items-center justify-center px-6 py-3 font-semibold text-white bg-accent hover:bg-accent-dark hover:shadow-lg rounded-full transition-all text-xs md:text-sm shadow-sm"
              >
                Book a Test Now
              </Link>
              <Link 
                href="/packages" 
                className="inline-flex items-center justify-center px-6 py-3 font-semibold text-white bg-transparent border-2 border-white hover:bg-white hover:text-primary rounded-full transition-all text-xs md:text-sm"
              >
                Health Packages
              </Link>
            </div>
          </div>

          {/* Hero Image graphic (5/12 width on large screens) */}
          <div className="lg:col-span-5 relative h-64 sm:h-80 lg:h-[400px] w-full max-w-md mx-auto order-none">
            <Image
              src="/hero-banner.png"
              alt="Suncare Laboratory Hero Banner"
              fill
              className="object-contain"
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      {/* Offer Banner Strip */}
      <div className="bg-gradient-to-r from-accent to-accent-dark text-white py-3.5 text-center text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm select-none">
        🎉 Monsoon Offer! Diagnostic Prices Starting from ₹80 Only! Free Home Collection.
      </div>

      {/* Popular Blood Tests (Horizontal Scrolling Row on Mobile) */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-6">
            <div className="text-left">
              <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-gray-800">Our Popular Tests</h2>
              <p className="text-gray-400 text-xs md:text-sm mt-1">Select from our most ordered diagnostic tests in Thane West</p>
            </div>
            <Link href="/tests" className="text-xs md:text-sm font-bold text-primary hover:underline shrink-0">
              View All Tests →
            </Link>
          </div>

          {loadingData ? (
            <div className="flex justify-center items-center py-10">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            /* Category horizontal scrolling row (pills scroll list) */
            <div className="flex gap-5 overflow-x-auto pb-4 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none snap-x snap-mandatory items-stretch">
              {popularTests.map((test) => (
                <div key={test.id} className="w-[280px] sm:w-[320px] shrink-0 snap-start flex">
                  <TestCard test={test} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Body Checkup Package */}
      {fullBodyPackage && (
        <section className="py-12 md:py-16 bg-gray-50 border-t border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8">
              <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-primary">Featured Wellness Checkup</h2>
              <p className="text-gray-500 text-xs md:text-sm mt-1.5 max-w-lg mx-auto">
                Comprehensive body profiles checking heart, liver, kidney, blood count, sugar and vitamins in a single appointment.
              </p>
            </div>
            <ScrollReveal direction="up">
              <PackageCard pkg={fullBodyPackage} featured={true} />
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Counter Statistics Strip */}
      <CounterSection />

      {/* Why Choose Suncare Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-primary">Why Choose Suncare Lab?</h2>
            <p className="text-gray-500 text-xs md:text-sm mt-1.5">Your health is our utmost priority. We ensure the highest standards.</p>
          </div>

          {/* Core Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {whyChooseUs.map((item) => (
              <ScrollReveal key={item.id} delay={item.id * 80}>
                <div className="bg-white border border-gray-100 rounded-custom p-6 md:p-8 flex flex-col items-center text-center gap-4 h-full shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-5xl">{item.icon}</span>
                  <h3 className="font-heading font-bold text-gray-800 text-base md:text-lg">{item.title}</h3>
                  <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Senior Discount Promo Banner */}
      <SeniorDiscount />

      {/* Home Sample Collection Banner */}
      <HomeCollection />

      {/* Contact Quick Strip */}
      <section className="bg-gray-900 text-white py-8 text-center border-t border-gray-800 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-around items-center gap-6">
          <div className="text-center md:text-left">
            <strong className="block text-base md:text-lg text-white">Need Help with Booking?</strong>
            <span className="text-xs text-gray-400 mt-1 block">Speak to our healthcare representative right now</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3.5">
            <a href="tel:7021232009" className="inline-flex items-center justify-center px-5 py-2.5 font-bold text-white bg-accent hover:bg-accent-dark rounded-full transition-all text-xs md:text-sm shadow-sm border-none cursor-pointer">
              📞 Call 7021232009
            </a>
            <a href="tel:9167965019" className="inline-flex items-center justify-center px-5 py-2.5 font-bold text-white bg-accent hover:bg-accent-dark rounded-full transition-all text-xs md:text-sm shadow-sm border-none cursor-pointer">
              📞 Call 9167965019
            </a>
            <a 
              href="https://wa.me/917021232009?text=Hi%20Suncare%20Lab" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center px-5 py-2.5 font-bold text-white bg-success hover:bg-[#007f3d] rounded-full transition-all text-xs md:text-sm shadow-sm border-none cursor-pointer"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
