import React from 'react';
import ProductCard from './ProductCard';
import { Product } from '../types';

interface RecommendationSectionProps {
  userName: string;
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewAll: () => void;
}

const RecommendationSection: React.FC<RecommendationSectionProps> = ({ userName, products, onAddToCart, onViewAll }) => {
  if (products.length === 0) return null;

  return (
    <div className="py-4 bg-orange-50/50">
      <div className="px-4 mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">
          {userName}, <span className="text-gray-500 font-normal">Still looking for these?</span>
        </h2>
        <button 
          onClick={onViewAll}
          className="text-xs font-semibold text-primary hover:text-secondary focus:outline-none"
        >
          VIEW ALL
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-3 px-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={onAddToCart} 
          />
        ))}
      </div>
    </div>
  );
};

export default RecommendationSection;