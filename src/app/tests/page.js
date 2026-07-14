'use client';

import { useState, useEffect, useMemo } from 'react';
import { categories } from '@/lib/data';
import TestCard from '@/components/TestCard';
import ScrollReveal from '@/components/ScrollReveal';

export default function TestsPage() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const res = await fetch('/api/tests');
        const data = await res.json();
        if (data.success) {
          setTests(data.tests);
        }
      } catch (err) {
        console.error('Error fetching tests:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTests();
  }, []);

  const filteredTests = useMemo(() => {
    return tests.filter((test) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        test.category.toLowerCase().replace(/\s+/g, '-') === selectedCategory;
      
      const matchesSearch =
        test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        test.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (test.parameters && test.parameters.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase())));

      return matchesCategory && matchesSearch;
    });
  }, [tests, selectedCategory, searchQuery]);

  return (
    <div className="bg-customBg min-h-[80vh] py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center mb-8 md:mb-12">
          <span className="inline-flex items-center justify-center px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-primary-light text-primary tracking-wide">
            Comprehensive Menu
          </span>
          <h1 className="font-heading font-extrabold text-2xl md:text-4xl text-gray-800 mt-2">
            Book Diagnostic Blood Tests
          </h1>
          <p className="text-gray-500 text-sm md:text-base mt-2.5 max-w-xl mx-auto">
            Browse and search our full menu of diagnostic tests. Select multiple tests, add them to your cart, and book a home sample collection.
          </p>
        </div>

        {/* Filter & Search Panel */}
        <div className="bg-white p-5 md:p-6 rounded-custom-lg shadow-sm mb-8 flex flex-col gap-5 border border-gray-100">
          
          {/* Search bar */}
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="Search blood test by name or parameter (e.g. Thyroid, Hb, Liver)..."
              className="w-full pl-11 pr-5 py-3 border-2 border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-full text-xs md:text-sm bg-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Category Filter Pills (Horizontal scrolling list) */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-bold rounded-full transition-all shrink-0 snap-start flex items-center gap-1.5 border cursor-pointer ${isActive ? 'bg-primary border-primary text-white' : 'bg-transparent border-primary text-primary hover:bg-primary hover:text-white'}`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid List */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <ScrollReveal>
            {filteredTests.length === 0 ? (
              <div className="text-center py-16 px-6 bg-white border border-gray-100 rounded-custom-lg shadow-sm text-gray-500">
                <span className="text-5xl block mb-4">🔬</span>
                <h3 className="font-heading font-bold text-gray-800 text-lg">No tests found matching your search</h3>
                <p className="text-sm mt-2 max-w-sm mx-auto">Try adjusting your filters or search keywords.</p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                  className="px-6 py-2.5 font-bold text-white bg-primary hover:bg-primary-dark rounded-full transition-all text-xs md:text-sm shadow-sm border-none mt-4 cursor-pointer"
                >
                  Reset Search Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTests.map((test) => (
                  <TestCard key={test.id} test={test} />
                ))}
              </div>
            )}
          </ScrollReveal>
        )}

        {/* Delivery Promo Info Card */}
        <div className="bg-[#E8F4FD] border border-primary/10 rounded-custom-lg p-5 md:p-6 mt-12 flex flex-col md:flex-row items-center gap-5">
          <span className="text-4xl shrink-0">🛵</span>
          <div className="flex-1 text-left">
            <h4 className="text-primary-dark font-extrabold text-base md:text-lg">Free Home Sample Collection Available!</h4>
            <p className="text-gray-500 text-xs md:text-sm mt-1">
              Add any tests to your cart and book. Our trained phlebotomist will visit you in Thane West. Reports will be sent via Email/WhatsApp.
            </p>
          </div>
          <a 
            href="tel:7021232009" 
            className="px-6 py-3 font-semibold text-white bg-primary hover:bg-primary-dark rounded-full transition-all text-xs md:text-sm shadow-sm border-none cursor-pointer shrink-0"
          >
            Book via Phone
          </a>
        </div>
      </div>
    </div>
  );
}
