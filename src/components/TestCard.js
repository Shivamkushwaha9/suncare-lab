'use client';

import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/Toast';

export default function TestCard({ test }) {
  const { addToCart, removeFromCart, isInCart } = useCart();
  const { showToast } = useToast();
  
  const inCart = isInCart(test.id);
  const discountPercent = Math.round(((test.marketPrice - test.price) / test.marketPrice) * 100);

  const handleCartClick = () => {
    if (inCart) {
      removeFromCart(test.id);
      showToast(`${test.name} removed from cart`, 'info');
    } else {
      addToCart({
        id: test.id,
        name: test.name,
        price: test.price,
        type: 'test'
      });
      showToast(`${test.name} added to cart`, 'success');
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-custom p-4 md:p-5 shadow-sm hover:-translate-y-1 hover:shadow-md hover:border-primary/20 flex flex-col justify-between transition-all duration-300 min-h-[250px]">
      <div>
        {/* Card Header (Category, Icon & Title) */}
        <div className="flex gap-3.5 items-start">
          <span className="text-3xl shrink-0">{test.icon || '🔬'}</span>
          <div className="flex-1">
            <div className="flex flex-wrap gap-1.5 items-center">
              <span className="inline-flex items-center justify-center px-2 py-0.5 text-[9px] font-extrabold uppercase rounded-full bg-primary-light text-primary tracking-wide">
                {test.category}
              </span>
              {(test.isNewTest || test.isNew) && (
                <span className="inline-flex items-center justify-center px-2 py-0.5 text-[9px] font-extrabold uppercase rounded-full bg-accent-light text-accent-dark tracking-wide animate-pulse">
                  NEW
                </span>
              )}
            </div>
            <h3 className="font-heading font-bold text-gray-800 text-lg leading-tight mt-1.5">{test.name}</h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-gray-500 my-3 leading-relaxed min-h-[36px]">
          {test.description}
        </p>

        {/* Parameters list (Grid format for mobile) */}
        {test.parameters && test.parameters.length > 0 && (
          <div className="my-3.5">
            <strong className="text-xs text-gray-800 block font-semibold">Includes {test.parameters.length} Parameters:</strong>
            <ul className="text-xs text-gray-500 mt-1.5 pl-3 list-disc grid grid-cols-2 gap-x-3 gap-y-1">
              {test.parameters.slice(0, 6).map((param, index) => (
                <li key={index} className="overflow-hidden text-ellipsis white-space-nowrap pr-1" title={param}>
                  {param}
                </li>
              ))}
              {test.parameters.length > 6 && (
                <li className="text-primary font-bold list-none mt-0.5">
                  + {test.parameters.length - 6} more
                </li>
              )}
            </ul>
          </div>
        )}
      </div>

      {/* Bottom price and cart actions wrapper */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center mt-4 border-t border-gray-100 pt-3.5 gap-3">
        <div className="flex items-baseline flex-wrap gap-1">
          <span className="line-through text-danger text-xs mr-1">
            ₹{test.marketPrice}
          </span>
          <span className="font-heading font-extrabold text-xl text-primary">
            ₹{test.price}
          </span>
          <span className="inline-flex items-center justify-center px-2 py-0.5 text-[9px] font-bold rounded-md bg-success-light text-success ml-1.5">
            {discountPercent}% OFF
          </span>
        </div>

        <button
          onClick={handleCartClick}
          className={`px-4 py-2 text-xs font-bold text-white rounded-full transition-all text-center ${inCart ? 'bg-success hover:bg-success/90' : 'bg-primary hover:bg-primary-dark shadow-sm'}`}
        >
          {inCart ? 'Added ✓' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
