import React from 'react';

interface ToastProps {
  message: string;
  isVisible: boolean;
}

const Toast: React.FC<ToastProps> = ({ message, isVisible }) => {
  return (
    <div 
      className={`fixed top-20 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg transition-all duration-300 z-[60] flex items-center space-x-2 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
    >
      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
};

export default Toast;