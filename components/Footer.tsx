import React from 'react';
import { Home, PlayCircle, LayoutGrid, User, ShoppingCart } from 'lucide-react';

interface FooterProps {
  cartItemCount: number;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Footer: React.FC<FooterProps> = ({ cartItemCount, activeTab, onTabChange }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'play', icon: PlayCircle, label: 'Play' },
    { id: 'categories', icon: LayoutGrid, label: 'Categories' },
    { id: 'account', icon: User, label: 'Account' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <div className="flex justify-between items-center max-w-4xl mx-auto">
        {navItems.map((item) => (
          <button 
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`flex flex-col items-center justify-center w-12 h-12 space-y-1 transition-colors ${
              activeTab === item.id ? 'text-primary scale-105' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <item.icon className={`w-6 h-6 ${activeTab === item.id ? 'fill-current' : ''}`} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}

        <button 
          onClick={() => onTabChange('cart')}
          className={`flex flex-col items-center justify-center w-12 h-12 space-y-1 transition-colors relative group ${
            activeTab === 'cart' ? 'text-primary scale-105' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <div className="relative">
            <ShoppingCart className={`w-6 h-6 ${activeTab === 'cart' ? 'fill-current' : ''}`} />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold min-w-[16px] h-4 flex items-center justify-center rounded-full px-1 animate-bounce">
                {cartItemCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium group-hover:text-primary">Cart</span>
        </button>
      </div>
    </nav>
  );
};

export default Footer;