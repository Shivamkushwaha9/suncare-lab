'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { tests, packages, whyChooseUs } from '@/lib/data';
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
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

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
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span>🌟</span>
              <span>Accurate • Reliable • Trusted Diagnostics</span>
            </div>
            <h2 className="hero-title heading-font" style={{ color: '#fff', fontSize: '2.8rem', lineHeight: 1.15, marginBottom: '20px' }}>
              When Test Results Demand Accuracy
            </h2>
            <p className="hero-description" style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem', marginBottom: '32px' }}>
              Thane's trusted diagnostic partner. Get accurate blood tests & full body checkup packages from the comfort of your home with free sample collection.
            </p>

            {/* Test Search Bar */}
            <div style={{ position: 'relative', width: '100%', maxWidth: '500px' }}>
              <div className="hero-search" style={{
                display: 'flex',
                background: '#fff',
                borderRadius: '50px',
                padding: '4px',
                boxShadow: 'var(--shadow-lg)'
              }}>
                <input
                  type="text"
                  placeholder="Search blood tests (e.g., CBC, Sugar)..."
                  style={{
                    flex: 1,
                    border: 'none',
                    outline: 'none',
                    padding: '12px 24px',
                    borderRadius: '50px',
                    fontSize: '0.95rem'
                  }}
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                <button className="btn btn-accent btn-pill" style={{ padding: '12px 24px' }}>
                  🔍 Search
                </button>
              </div>

              {/* Search dropdown results */}
              {searchResults.length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  width: '100%',
                  background: '#fff',
                  borderRadius: '12px',
                  boxShadow: 'var(--shadow-xl)',
                  marginTop: '8px',
                  zIndex: 100,
                  overflow: 'hidden'
                }}>
                  {searchResults.map((test) => (
                    <div
                      key={test.id}
                      onClick={() => handleSearchSelect(test)}
                      style={{
                        padding: '12px 20px',
                        borderBottom: '1px solid var(--border-light)',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        transition: 'background 0.2s'
                      }}
                      className="search-item"
                    >
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.95rem', color: 'var(--text)' }}>{test.name}</strong>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{test.category}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontWeight: 700, color: 'var(--primary)' }}>₹{test.price}</span>
                        <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>+ Book</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div style={{ display: 'flex', gap: '16px', marginTop: '30px' }}>
              <Link href="/tests" className="btn btn-accent btn-pill">
                Book a Test Now
              </Link>
              <Link href="/packages" className="btn btn-outline btn-pill" style={{ borderColor: '#fff', color: '#fff' }}>
                Health Packages
              </Link>
            </div>
          </div>

          <div style={{
            position: 'relative',
            height: '420px',
            width: '100%',
            animation: 'fadeInRight 0.8s ease'
          }} className="hero-img-container">
            <Image
              src="/hero-banner.png"
              alt="Suncare Laboratory Hero Banner"
              fill
              style={{ objectFit: 'contain' }}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Monsoon Offer banner */}
      <div style={{
        background: 'linear-gradient(90deg, #F5A623 0%, #FF8F00 50%, #F5A623 100%)',
        color: '#fff',
        padding: '12px 24px',
        textAlign: 'center',
        fontWeight: 700,
        fontSize: '1.05rem',
        boxShadow: 'var(--shadow-sm)',
        letterSpacing: '0.5px'
      }}>
        ⛈️ MONSOON OFFER: Get Complete Blood Testing starting at just ₹80! Free Home Sample Collection included! 🏠
      </div>

      {/* Popular Tests Section */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="section-title">
            <h2 className="heading-font">Our Popular Blood Tests</h2>
            <p>Our most frequently booked diagnostics tests. Highly accurate results delivered same day.</p>
          </div>
          
          <ScrollReveal>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '30px',
              marginTop: '40px'
            }}>
              {popularTests.map((test) => (
                <TestCard key={test.id} test={test} />
              ))}
            </div>
          </ScrollReveal>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link href="/tests" className="btn btn-outline btn-pill">
              View All 10+ Diagnostic Tests →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Full Body Package Section */}
      {fullBodyPackage && (
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="section-title">
              <h2 className="heading-font">Featured Health Checkup Package</h2>
              <p>Get a complete assessment of your health with our all-in-one wellness profile.</p>
            </div>
            
            <ScrollReveal direction="down">
              <div style={{ maxWidth: '850px', margin: '40px auto 0' }}>
                <PackageCard pkg={fullBodyPackage} featured={true} />
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Counters Strip */}
      <CounterSection />

      {/* Why Choose Suncare Section */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="section-title">
            <h2 className="heading-font">Why Choose Suncare Lab?</h2>
            <p>Your health is our utmost priority. We ensure the highest standard of diagnostic services.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px',
            marginTop: '40px'
          }}>
            {whyChooseUs.map((item) => (
              <ScrollReveal key={item.id} delay={item.id * 100}>
                <div className="card" style={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  alignItems: 'center',
                  textAlign: 'center',
                  padding: '32px 24px'
                }}>
                  <span style={{ fontSize: '3rem' }}>{item.icon}</span>
                  <h3 className="heading-font" style={{ fontSize: '1.2rem', color: 'var(--text)' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Senior Discount Banner */}
      <SeniorDiscount />

      {/* Home Sample Collection Banner */}
      <HomeCollection />

      {/* Contact Quick Strip */}
      <section style={{
        background: '#002255',
        color: '#fff',
        padding: '24px 0',
        textAlign: 'center'
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <strong style={{ display: 'block', fontSize: '1.1rem', color: '#fff' }}>Need Help in Booking?</strong>
            <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>Talk to our health expert now</span>
          </div>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="tel:7021232009" className="btn btn-accent btn-pill btn-sm">
              📞 Call 7021232009
            </a>
            <a href="tel:9167965019" className="btn btn-accent btn-pill btn-sm">
              📞 Call 9167965019
            </a>
            <a href="https://wa.me/917021232009?text=Hi%20Suncare%20Lab" target="_blank" rel="noopener noreferrer" className="btn btn-success btn-pill btn-sm">
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>

      <style jsx global>{`
        .search-item:hover {
          background: var(--primary-light) !important;
        }
        @media (max-width: 900px) {
          .hero-content {
            grid-template-columns: 1fr !important;
            text-align: center !important;
            gap: 32px !important;
            padding: 40px 24px !important;
          }
          .hero-img-container {
            height: 300px !important;
          }
          .hero-search {
            margin: 0 auto !important;
          }
          .hero-badge {
            margin: 0 auto 20px !important;
          }
          .hero-title {
            font-size: 2.2rem !important;
          }
        }
      `}</style>
    </div>
  );
}
