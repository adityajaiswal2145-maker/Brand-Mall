import React from 'react';
import { CATEGORIES } from '../constants';

interface CategoryScrollProps {
  selectedCategory: string | null;
  onSelectCategory: (label: string) => void;
}

const CategoryScroll: React.FC<CategoryScrollProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="py-4 bg-white border-b border-gray-100">
      <div className="flex overflow-x-auto no-scrollbar space-x-6 px-4 pb-2">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.label;
          return (
            <button 
              key={category.id} 
              onClick={() => onSelectCategory(category.label)}
              className="flex flex-col items-center flex-shrink-0 cursor-pointer group focus:outline-none"
              type="button"
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-2 transition-all duration-300 border ${
                isSelected 
                  ? 'bg-primary border-primary text-white shadow-md scale-105' 
                  : 'bg-orange-50 border-orange-100 group-hover:bg-orange-100'
              }`}>
                {category.icon}
              </div>
              <span className={`text-xs font-medium transition-colors ${
                isSelected ? 'text-primary font-bold' : 'text-gray-600 group-hover:text-primary'
              }`}>
                {category.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryScroll;