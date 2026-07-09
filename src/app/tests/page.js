'use client';

import { useState, useMemo } from 'react';
import { tests, categories } from '@/lib/data';
import TestCard from '@/components/TestCard';
import ScrollReveal from '@/components/ScrollReveal';

export default function TestsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTests = useMemo(() => {
    return tests.filter((test) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        test.category.toLowerCase().replace(/\s+/g, '-') === selectedCategory;
      
      const matchesSearch =
        test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        test.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        test.parameters.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div style={{ background: 'var(--bg)', minHeight: '80vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Page Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="badge badge-primary">Comprehensive Menu</span>
          <h1 className="heading-font" style={{ fontSize: '2.5rem', color: 'var(--text)', marginTop: '8px' }}>
            Book Diagnostic Blood Tests
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px', maxWidth: '600px', marginInline: 'auto' }}>
            Browse and search our full menu of diagnostic tests. Select multiple tests, add them to your cart, and book a home sample collection.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div style={{
          background: '#fff',
          padding: '24px',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-sm)',
          marginBottom: '40px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          {/* Search bar */}
          <div className="form-group" style={{ margin: 0, position: 'relative' }}>
            <input
              type="text"
              placeholder="🔍 Search blood test by name or parameter (e.g. Thyroid, Hb, Liver)..."
              className="form-input"
              style={{ paddingLeft: '48px', borderRadius: '30px' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span style={{
              position: 'absolute',
              left: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '1.2rem',
              color: 'var(--text-muted)'
            }}></span>
          </div>

          {/* Category Filter Pills */}
          <div style={{
            display: 'flex',
            gap: '10px',
            overflowX: 'auto',
            paddingBottom: '8px',
            scrollbarWidth: 'none', // Firefox
            msOverflowStyle: 'none' // IE/Edge
          }} className="category-scroll">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`btn btn-sm ${isActive ? 'btn-primary' : 'btn-outline'}`}
                  style={{
                    borderRadius: '20px',
                    padding: '8px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    whiteSpace: 'nowrap'
                  }}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid List */}
        <ScrollReveal>
          {filteredTests.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 24px',
              background: '#fff',
              borderRadius: '16px',
              boxShadow: 'var(--shadow-sm)',
              color: 'var(--text-muted)'
            }}>
              <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>🔬</span>
              <h3>No tests found matching your search</h3>
              <p style={{ marginTop: '8px' }}>Try adjusting your filters or search keywords.</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="btn btn-primary"
                style={{ marginTop: '20px', borderRadius: '20px' }}
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '30px'
            }}>
              {filteredTests.map((test) => (
                <TestCard key={test.id} test={test} />
              ))}
            </div>
          )}
        </ScrollReveal>

        {/* Home Visit Info */}
        <div style={{
          background: 'var(--primary-light)',
          border: '1px solid rgba(0, 86, 184, 0.15)',
          padding: '24px',
          borderRadius: '16px',
          marginTop: '60px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap'
        }}>
          <span style={{ fontSize: '2.5rem' }}>🛵</span>
          <div style={{ flex: 1, minWidth: '260px' }}>
            <h4 style={{ color: 'var(--primary-dark)', fontWeight: 700 }}>Free Home Sample Collection Available!</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Add any tests to your cart and book. Our trained phlebotomist will visit you in Thane West. Reports will be sent via Email/WhatsApp.
            </p>
          </div>
          <a href="tel:7021232009" className="btn btn-primary btn-pill">
            Book via Phone
          </a>
        </div>
      </div>

      <style jsx global>{`
        .category-scroll::-webkit-scrollbar {
          display: none; /* Safari and Chrome */
        }
      `}</style>
    </div>
  );
}
