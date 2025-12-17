import React from 'react';
import { Star } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full relative overflow-hidden group">
      {product.discount && (
        <span className="absolute top-2 left-2 bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm z-10">
          {product.discount}% OFF
        </span>
      )}
      
      <div className="h-40 overflow-hidden relative w-full bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="p-3 flex flex-col flex-grow">
        <p className="text-xs text-gray-400 mb-1">{product.category}</p>
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 flex-grow min-h-[40px]">
          {product.name}
        </h3>
        
        <div className="flex items-center mb-2">
          <div className="flex items-center bg-green-600 text-white px-1.5 py-0.5 rounded text-[10px] font-bold mr-2">
            <span>{product.rating}</span>
            <Star className="w-2.5 h-2.5 ml-0.5 fill-current" />
          </div>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
            )}
          </div>
          
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="bg-orange-50 text-primary border border-orange-200 hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer z-20 px-5 py-1.5 rounded-lg text-xs font-bold uppercase shadow-sm tracking-wide"
            aria-label="Add to cart"
            type="button"
          >
            ADD
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;