import React, { useState } from 'react';
import { ArrowLeft, MapPin, Trash2, Plus, CreditCard, Lock, User } from 'lucide-react';
import { Product, UserProfile } from '../types';
import ProductCard from './ProductCard';

// --- Shared Components ---
const PageHeader = ({ title, onBack }: { title: string, onBack: () => void }) => (
  <div className="flex items-center p-4 bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
    <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
      <ArrowLeft className="w-5 h-5 text-gray-700" />
    </button>
    <h1 className="ml-2 text-lg font-bold text-gray-800">{title}</h1>
  </div>
);

// --- Sub-Pages ---

export const AdminLoginView = ({ onBack, onLoginSuccess }: { onBack: () => void, onLoginSuccess: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Hardcoded credentials for the owner
    if (email === 'admin@brandmall.com' && password === 'admin123') {
        onLoginSuccess();
    } else {
        setError('Invalid Email or Password');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="p-4">
        <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full w-fit">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
      </div>
      
      <div className="flex-1 flex flex-col justify-center px-6 pb-20">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-primary">
                    <Lock className="w-8 h-8" />
                </div>
            </div>
            
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">Admin Access</h2>
            <p className="text-center text-gray-500 mb-8 text-sm">Restricted area. Please login to continue.</p>

            <form onSubmit={handleLogin} className="space-y-4">
                <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 ml-1">Email ID</label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); setError(''); }}
                            className="w-full pl-10 p-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                            placeholder="admin@brandmall.com"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 ml-1">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(''); }}
                            className="w-full pl-10 p-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                {error && (
                    <div className="text-red-500 text-xs font-medium text-center bg-red-50 p-2 rounded-lg">
                        {error}
                    </div>
                )}

                <button 
                    type="submit"
                    className="w-full bg-primary text-white py-4 rounded-xl font-bold text-sm shadow-lg shadow-orange-200 hover:bg-secondary transition-all mt-4"
                >
                    Login to Dashboard
                </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export const EditProfileView = ({ onBack, user, onSave }: { onBack: () => void, user: UserProfile, onSave: (u: UserProfile) => void }) => {
  const [formData, setFormData] = useState<UserProfile>(user);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PageHeader title="Edit Profile" onBack={onBack} />
      <div className="p-4 space-y-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Full Name</label>
            <input 
              name="name"
              type="text" 
              value={formData.name} 
              onChange={handleChange}
              className="w-full p-3 bg-gray-50 rounded-lg text-sm text-gray-900 border-none focus:ring-1 focus:ring-primary outline-none font-medium placeholder-gray-400"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Email Address</label>
            <input 
              name="email"
              type="email" 
              value={formData.email} 
              onChange={handleChange}
              className="w-full p-3 bg-gray-50 rounded-lg text-sm text-gray-900 border-none focus:ring-1 focus:ring-primary outline-none font-medium placeholder-gray-400"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Phone Number</label>
            <input 
              name="phone"
              type="tel" 
              value={formData.phone} 
              onChange={handleChange}
              className="w-full p-3 bg-gray-50 rounded-lg text-sm text-gray-900 border-none focus:ring-1 focus:ring-primary outline-none font-medium placeholder-gray-400"
            />
          </div>
        </div>
        <button 
          onClick={() => onSave(formData)} 
          className="w-full bg-primary text-white py-3 rounded-xl font-bold shadow-lg hover:bg-secondary transition-colors"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export const OrdersView = ({ onBack }: { onBack: () => void }) => (
  <div className="min-h-screen bg-gray-50 pb-20">
    <PageHeader title="My Orders" onBack={onBack} />
    <div className="p-4 space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className={`text-xs font-bold px-2 py-1 rounded ${i === 1 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                {i === 1 ? 'Delivered' : 'On the way'}
              </span>
              <p className="text-xs text-gray-400 mt-1">{i === 1 ? 'Arrived on Jan 20' : 'Arriving Tomorrow'}</p>
            </div>
            <span className="text-sm font-bold">₹{1200 * i}</span>
          </div>
          <div className="flex gap-3">
            <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden">
                <img src={`https://picsum.photos/100/100?random=${i+10}`} className="w-full h-full object-cover" alt="Order item" />
            </div>
            <div>
              <h3 className="text-sm font-medium">Brand Mall Order #{1000 + i}</h3>
              <p className="text-xs text-gray-500">Item Count: {i}</p>
            </div>
          </div>
          <button className="w-full mt-3 py-2 border border-gray-200 rounded-lg text-xs font-semibold text-gray-600">
            View Details
          </button>
        </div>
      ))}
    </div>
  </div>
);

export const WishlistView = ({ onBack, products, onAddToCart }: { onBack: () => void, products: Product[], onAddToCart: (p: Product) => void }) => (
  <div className="min-h-screen bg-gray-50 pb-20">
    <PageHeader title="My Wishlist" onBack={onBack} />
    <div className="p-4 grid grid-cols-2 gap-3">
      {products.slice(0, 4).map(product => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  </div>
);

export const AddressesView = ({ onBack }: { onBack: () => void }) => (
  <div className="min-h-screen bg-gray-50 pb-20">
    <PageHeader title="Saved Addresses" onBack={onBack} />
    <div className="p-4 space-y-4">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 relative">
        <div className="flex items-center space-x-2 mb-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="font-bold text-sm">Home</span>
            <span className="bg-gray-100 text-xs px-2 rounded">Default</span>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">
            123, Green Park Residency,<br/>
            Sector 14, MG Road,<br/>
            Bangalore, 560001
        </p>
        <div className="absolute top-4 right-4 text-gray-400">
            <Trash2 className="w-4 h-4" />
        </div>
      </div>
      <button className="w-full py-3 border border-dashed border-primary text-primary rounded-xl font-semibold flex items-center justify-center space-x-2 bg-orange-50">
        <Plus className="w-4 h-4" />
        <span>Add New Address</span>
      </button>
    </div>
  </div>
);

export const PaymentsView = ({ onBack }: { onBack: () => void }) => (
  <div className="min-h-screen bg-gray-50 pb-20">
    <PageHeader title="Saved Payments" onBack={onBack} />
    <div className="p-4 space-y-3">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
         <div className="flex items-center space-x-3">
            <div className="w-10 h-6 bg-gray-200 rounded"></div>
            <div>
                <p className="text-sm font-bold">**** 1234</p>
                <p className="text-xs text-gray-400">Expires 12/26</p>
            </div>
         </div>
         <span className="text-xs text-primary font-bold">EDIT</span>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
         <div className="flex items-center space-x-3">
            <div className="w-10 h-6 bg-gray-200 rounded"></div>
            <div>
                <p className="text-sm font-bold">UPI ID</p>
                <p className="text-xs text-gray-400">john@upi</p>
            </div>
         </div>
         <span className="text-xs text-primary font-bold">EDIT</span>
      </div>
    </div>
  </div>
);

export const InfoView = ({ onBack, title, content }: { onBack: () => void, title: string, content: string }) => (
  <div className="min-h-screen bg-gray-50 pb-20">
    <PageHeader title={title} onBack={onBack} />
    <div className="p-4 bg-white m-4 rounded-xl shadow-sm border border-gray-100">
        <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{content}</p>
    </div>
  </div>
);
