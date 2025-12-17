import React from 'react';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartViewProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onCheckout: () => void;
  onPlaceOrder: () => void;
}

const CartView: React.FC<CartViewProps> = ({ cartItems, onUpdateQuantity, onCheckout, onPlaceOrder }) => {
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalSavings = cartItems.reduce((sum, item) => {
    const original = item.originalPrice || item.price;
    return sum + ((original - item.price) * item.quantity);
  }, 0);

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center p-4">
        <div className="bg-orange-50 p-6 rounded-full mb-4">
          <ShoppingBag className="w-12 h-12 text-primary/50" />
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <button 
          onClick={onCheckout} // Reusing checkout handler to go back home
          className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-secondary transition-colors"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-4">
      <h2 className="text-xl font-bold px-4 mb-4 text-gray-800">Shopping Cart ({cartItems.length})</h2>
      
      <div className="space-y-4 px-4">
        {cartItems.map((item) => (
          <div key={item.id} className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex gap-3">
            <div className="w-20 h-20 bg-gray-50 rounded-md flex-shrink-0 overflow-hidden">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-grow flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-800 line-clamp-1">{item.name}</h3>
                <p className="text-xs text-gray-400">{item.category}</p>
              </div>
              
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-gray-900">₹{item.price * item.quantity}</span>
                  {item.originalPrice && (
                    <span className="text-xs text-gray-400 line-through">₹{item.originalPrice * item.quantity}</span>
                  )}
                </div>
                
                <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200">
                  <button 
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="p-1 hover:bg-gray-200 rounded-l-lg text-gray-600"
                  >
                    {item.quantity > 1 ? <Minus className="w-3 h-3" /> : <Trash2 className="w-3 h-3 text-red-500" />}
                  </button>
                  <span className="w-8 text-center text-xs font-semibold">{item.quantity}</span>
                  <button 
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="p-1 hover:bg-gray-200 rounded-r-lg text-gray-600"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bill Details */}
      <div className="mt-6 mx-4 bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-3 text-sm">Bill Details</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-gray-500">
            <span>Item Total</span>
            <span>₹{totalAmount}</span>
          </div>
          <div className="flex justify-between text-green-600">
            <span>Savings</span>
            <span>-₹{totalSavings}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>Delivery Fee</span>
            <span>FREE</span>
          </div>
          <div className="border-t border-dashed border-gray-200 my-2 pt-2 flex justify-between font-bold text-gray-900 text-base">
            <span>To Pay</span>
            <span>₹{totalAmount}</span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-16 left-0 right-0 p-4 bg-white border-t border-gray-100 z-40">
        <button 
          onClick={onPlaceOrder}
          className="w-full bg-primary text-white py-3 rounded-xl font-bold shadow-lg hover:bg-secondary transition-colors flex items-center justify-center"
        >
          Place Order • ₹{totalAmount}
        </button>
      </div>
    </div>
  );
};

export default CartView;