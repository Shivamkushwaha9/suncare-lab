'use client';

import { useState, useEffect } from 'react';
import PackageCard from '@/components/PackageCard';
import ScrollReveal from '@/components/ScrollReveal';

export default function PackagesPage() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch('/api/packages');
        const data = await res.json();
        if (data.success) {
          setPackages(data.packages);
        }
      } catch (err) {
        console.error('Error fetching packages:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  const fullBodyPackage = packages.find((p) => p.id === 'full-body');

  return (
    <div className="bg-customBg min-h-[80vh] py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center mb-8 md:mb-12">
          <span className="inline-flex items-center justify-center px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-accent-light text-accent-dark tracking-wide">
            Wellness Bundles
          </span>
          <h1 className="font-heading font-extrabold text-2xl md:text-4xl text-gray-800 mt-2">
            Comprehensive Health Packages
          </h1>
          <p className="text-gray-500 text-sm md:text-base mt-2.5 max-w-xl mx-auto">
            Get a full picture of your health. Our bundled packages offer complete assessments at highly discounted rates.
          </p>
        </div>

        {/* Featured Package */}
        {loading ? (
          <div className="flex justify-center items-center py-16">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          fullBodyPackage && (
            <ScrollReveal direction="up">
              <div className="max-w-3xl mx-auto mb-10 md:mb-16">
                <PackageCard pkg={fullBodyPackage} featured={true} />
              </div>
            </ScrollReveal>
          )
        )}

        {/* Package Preparation & Details FAQ Card */}
        <ScrollReveal>
          <div className="bg-white p-6 md:p-10 rounded-custom-lg shadow-sm border border-gray-100 max-w-3xl mx-auto">
            <h2 className="font-heading font-extrabold text-lg md:text-xl text-gray-800 mb-6 border-b border-gray-150 pb-3 text-left">
              Frequently Asked Questions (FAQ) & Booking Info
            </h2>

            <div className="flex flex-col gap-6 text-left">
              <div>
                <h4 className="text-primary-dark font-semibold text-sm md:text-base">Why do I need 12 hours of fasting?</h4>
                <p className="text-gray-500 text-xs md:text-sm mt-1.5 leading-relaxed">
                  Many blood parameters (especially sugar and lipid/cholesterol levels) change after eating. Fasting for 12 hours ensures that the baseline level in the blood is stable and gives an accurate diagnostic reading of your health.
                </p>
              </div>

              <div>
                <h4 className="text-primary-dark font-semibold text-sm md:text-base">What is included in the Full Body Checkup?</h4>
                <p className="text-gray-500 text-xs md:text-sm mt-1.5 leading-relaxed">
                  This package includes a comprehensive assessment: CBC (blood count), LFT (liver health), KFT (kidney health), Lipid Profile (cholesterol levels), HbA1c (average sugar levels), Vitamin B12, Vitamin D3, Urine Routine, and Iron studies.
                </p>
              </div>

              <div>
                <h4 className="text-primary-dark font-semibold text-sm md:text-base">How will I receive my package reports?</h4>
                <p className="text-gray-500 text-xs md:text-sm mt-1.5 leading-relaxed">
                  Suncare Laboratory delivers secure digital reports via Email and WhatsApp within 24 hours of sample collection. Hard copies can be provided upon request at the laboratory center.
                </p>
              </div>

              <div className="bg-primary-light border border-primary/15 p-4 rounded-lg mt-2">
                <h4 className="text-primary-dark font-bold text-sm flex items-center gap-2">
                  <span>👴</span>
                  <span>Senior Citizen Discount Applied!</span>
                </h4>
                <p className="text-gray-600 text-xs mt-1.5 leading-relaxed">
                  Elders aged 60 and above receive a flat 15% discount on the Complete Full Body Checkup (Pay only <strong className="text-primary-dark">₹1,530</strong> instead of ₹1,800). Tick the senior citizen checkbox when entering details to redeem.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
