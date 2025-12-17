import React from 'react';
import { Search, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  isBrandMall: boolean;
  onToggleBrandMall: () => void;
  searchTerm: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  isBrandMall, 
  onToggleBrandMall, 
  searchTerm, 
  onSearchChange 
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Bar with Logo/Toggle */}
      <div className="flex items-center justify-between px-4 py-2 bg-primary text-white">
        <div className="flex items-center space-x-2">
          <ShoppingBag className="w-6 h-6" />
          <span className="font-bold text-lg">ShopCart</span>
        </div>
        
        <button 
          onClick={onToggleBrandMall}
          className={`flex items-center px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-300 ${
            isBrandMall 
              ? 'bg-white text-primary shadow-lg' 
              : 'bg-orange-700 text-white opacity-80 hover:opacity-100'
          }`}
        >
          {isBrandMall ? 'Brand Mall ON' : 'Brand Mall OFF'}
        </button>
      </div>

      {/* Search Area */}
      <div className="p-3 bg-white">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-5 h-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full p-2.5 pl-10 text-sm text-gray-900 border border-gray-200 rounded-lg bg-gray-50 focus:ring-primary focus:border-primary outline-none transition-all"
            placeholder="Search for luvlap diaper..."
            value={searchTerm}
            onChange={onSearchChange}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
