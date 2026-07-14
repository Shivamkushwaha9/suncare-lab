'use client';

import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/Toast';

export default function PackageCard({ pkg, featured = false }) {
  const { addToCart, removeFromCart, isInCart, openCart } = useCart();
  const { showToast } = useToast();

  const inCart = isInCart(pkg.id);

  const handleBookClick = () => {
    if (!inCart) {
      addToCart({
        id: pkg.id,
        name: pkg.name,
        price: pkg.price,
        type: 'package'
      });
      showToast(`${pkg.name} added to cart`, 'success');
    }
    openCart();
  };

  return (
    <div className={`bg-white border rounded-custom p-5 md:p-6 shadow-sm flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${featured ? 'border-accent shadow-md ring-2 ring-accent/10' : 'border-gray-200 hover:-translate-y-1 hover:shadow-md'}`}>
      {featured && (
        <div className="absolute top-3 -right-8 bg-accent text-white py-1 px-8 rotate-45 text-[9px] font-bold uppercase tracking-wider shadow-sm z-10">
          POPULAR
        </div>
      )}

      <div>
        {/* Card Header (Icon, Type Badge & Title) */}
        <div className="flex items-center gap-3.5 mb-4 pr-6">
          <span className="text-4xl shrink-0">{pkg.icon || '🏥'}</span>
          <div>
            <span className="inline-flex items-center justify-center px-2 py-0.5 text-[9px] font-extrabold uppercase rounded-full bg-accent-light text-accent-dark tracking-wide">
              Wellness Package
            </span>
            <h3 className="font-heading font-bold text-gray-800 text-lg md:text-xl leading-tight mt-1">{pkg.name}</h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs md:text-sm text-gray-500 mb-5 leading-relaxed">
          {pkg.description}
        </p>

        {/* Tests Included List (Fully responsive grid: 1 col on mobile, 2 cols on tablet/desktop) */}
        <div className="mb-5">
          <strong className="text-xs md:text-sm text-gray-800 block mb-2 font-semibold">
            Tests Included ({pkg.testsIncluded.length}):
          </strong>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-gray-500 mt-2 font-medium">
            {pkg.testsIncluded.map((test, index) => (
              <li key={index} className="flex items-center gap-2 min-w-0">
                <span className="text-success text-sm shrink-0">✓</span>
                <span className="overflow-hidden text-ellipsis white-space-nowrap" title={test}>{test}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Fasting Requirement Notice */}
      <div className="bg-primary-light text-primary-dark px-3 py-2.5 rounded-lg text-[11px] md:text-xs font-semibold flex items-center gap-2 mb-5">
        <span className="text-sm">🕒</span>
        <span>{pkg.fastingRequired} Fasting Required Before Sample Collection.</span>
      </div>

      {/* Bottom price and CTA actions area (stacks vertically on small mobile viewports) */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center border-t border-gray-100 pt-4 gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-gray-400 block leading-tight">Package Price</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="font-heading font-extrabold text-2xl text-primary">₹{pkg.price}</span>
            <span className="text-xs text-gray-400">/- Only</span>
          </div>
        </div>

        <button
          onClick={handleBookClick}
          className={`px-5 py-2.5 text-xs md:text-sm font-bold text-white rounded-full transition-all text-center ${featured ? 'bg-accent hover:bg-accent-dark shadow-sm' : 'bg-primary hover:bg-primary-dark shadow-sm'}`}
        >
          {inCart ? 'View Cart ✓' : 'Book Now'}
        </button>
      </div>
    </div>
  );
}
