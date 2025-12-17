import React from 'react';

interface BannerProps {
  onShopNow: () => void;
}

const Banner: React.FC<BannerProps> = ({ onShopNow }) => {
  return (
    <div className="p-4 bg-white">
      <div className="relative w-full h-48 rounded-xl overflow-hidden shadow-lg group cursor-pointer" onClick={onShopNow}>
        <img 
          src="https://picsum.photos/800/400?random=10" 
          alt="Promotional Banner" 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex flex-col justify-center px-6">
          <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded w-fit mb-2">
            Limited Time Deal
          </span>
          <h2 className="text-2xl font-bold text-white mb-1">Super Sale</h2>
          <p className="text-gray-200 text-sm mb-3">Up to 70% off on Electronics</p>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onShopNow();
            }}
            className="bg-white text-primary px-4 py-2 rounded-lg font-semibold text-sm w-fit hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;