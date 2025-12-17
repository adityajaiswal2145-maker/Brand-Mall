import React, { useState } from 'react';
import { X, Smartphone, CreditCard, Banknote, CheckCircle, ChevronDown, AlertCircle } from 'lucide-react';

// --- Types ---
interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
}

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlaceOrder: () => void;
  totalAmount: number;
}

// --- Address Modal Component ---
export const AddressModal: React.FC<AddressModalProps> = ({ isOpen, onClose, onSave }) => {
  // State for form fields
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    street: '',
    apartment: '',
    city: '',
    state: '',
    pinCode: '',
    type: 'Home'
  });

  // State for validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  // Handle Input Changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => {
        const newErr = { ...prev };
        delete newErr[name];
        return newErr;
      });
    }
  };

  // Validation Logic
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.fullName.trim()) newErrors.fullName = "Name is required";
    if (!formData.phone.trim()) {
        newErrors.phone = "Phone is required";
    } else if (formData.phone.replace(/\D/g,'').length < 10) {
        newErrors.phone = "Enter valid 10-digit number";
    }
    if (!formData.street.trim()) newErrors.street = "Street address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.pinCode.trim()) {
        newErrors.pinCode = "PIN Code is required";
    } else if (formData.pinCode.length < 6) {
        newErrors.pinCode = "Invalid PIN";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      onSave();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-scale-in flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <h2 className="text-lg font-bold text-gray-900">Add New Address</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-5 space-y-4 overflow-y-auto no-scrollbar bg-white">
          
          <div className="space-y-4">
            {/* Full Name */}
            <div>
                <input 
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  type="text" 
                  placeholder="Full Name" 
                  className={`w-full p-3.5 bg-white border rounded-xl text-sm outline-none text-gray-900 placeholder-gray-500 transition-all ${errors.fullName ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary'}`}
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1 ml-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1"/>{errors.fullName}</p>}
            </div>
            
            {/* Phone */}
            <div>
                <input 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  type="tel" 
                  placeholder="Phone Number" 
                  className={`w-full p-3.5 bg-white border rounded-xl text-sm outline-none text-gray-900 placeholder-gray-500 transition-all ${errors.phone ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary'}`}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1"/>{errors.phone}</p>}
            </div>

            {/* Street Address */}
            <div>
                <input 
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  type="text" 
                  placeholder="Street Address" 
                  className={`w-full p-3.5 bg-white border rounded-xl text-sm outline-none text-gray-900 placeholder-gray-500 transition-all ${errors.street ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary'}`}
                />
                {errors.street && <p className="text-red-500 text-xs mt-1 ml-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1"/>{errors.street}</p>}
            </div>

            {/* Apartment (Optional) */}
            <input 
              name="apartment"
              value={formData.apartment}
              onChange={handleChange}
              type="text" 
              placeholder="Apartment, Suite, etc. (optional)" 
              className="w-full p-3.5 bg-white border border-gray-300 rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none text-gray-900 placeholder-gray-500"
            />

            {/* City & State */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                  <input 
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    type="text" 
                    placeholder="City" 
                    className={`w-full p-3.5 bg-white border rounded-xl text-sm outline-none text-gray-900 placeholder-gray-500 transition-all ${errors.city ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary'}`}
                  />
                  {errors.city && <p className="text-red-500 text-xs mt-1 ml-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1"/>{errors.city}</p>}
              </div>
              <div>
                  <input 
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    type="text" 
                    placeholder="State" 
                    className={`w-full p-3.5 bg-white border rounded-xl text-sm outline-none text-gray-900 placeholder-gray-500 transition-all ${errors.state ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary'}`}
                  />
                  {errors.state && <p className="text-red-500 text-xs mt-1 ml-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1"/>{errors.state}</p>}
              </div>
            </div>

            {/* PIN & Type */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                  <input 
                    name="pinCode"
                    value={formData.pinCode}
                    onChange={handleChange}
                    type="text" 
                    placeholder="PIN Code" 
                    maxLength={6}
                    className={`w-full p-3.5 bg-white border rounded-xl text-sm outline-none text-gray-900 placeholder-gray-500 transition-all ${errors.pinCode ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary'}`}
                  />
                  {errors.pinCode && <p className="text-red-500 text-xs mt-1 ml-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1"/>{errors.pinCode}</p>}
              </div>
              <div className="relative">
                <select 
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full p-3.5 border border-gray-300 rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none text-gray-900 appearance-none bg-white"
                >
                    <option>Home</option>
                    <option>Work</option>
                    <option>Other</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-100 flex gap-3 bg-white sticky bottom-0">
          <button 
            onClick={onClose}
            className="flex-1 py-3 border border-gray-300 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            className="flex-1 py-3 bg-secondary text-white rounded-xl font-bold hover:bg-orange-700 transition-colors shadow-lg shadow-orange-200"
          >
            Save Address
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Payment Modal Component ---
export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onPlaceOrder, totalAmount }) => {
  const [method, setMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  if (!isOpen) return null;

  const handleVerify = () => {
    if (upiId) setIsVerified(true);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-scale-in flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex justify-between items-start bg-gray-50/50">
            <div>
                <h2 className="text-xl font-extrabold text-gray-900">Complete Your Purchase</h2>
                <p className="text-xs text-gray-500 mt-1">Total to pay: <span className="text-primary font-bold">₹{totalAmount}</span></p>
            </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Payment Options */}
        <div className="p-5 space-y-4 overflow-y-auto bg-white">
          <h3 className="text-sm font-bold text-gray-700">Select Payment Method</h3>
          
          <div className="space-y-3">
            {/* UPI Option */}
            <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${method === 'upi' ? 'border-primary bg-orange-50/30' : 'border-gray-200 hover:border-gray-300'}`}>
              <input 
                type="radio" 
                name="payment" 
                className="w-4 h-4 text-primary focus:ring-primary accent-primary" 
                checked={method === 'upi'}
                onChange={() => setMethod('upi')}
              />
              <div className="ml-4 flex items-center space-x-3">
                <Smartphone className={`w-5 h-5 ${method === 'upi' ? 'text-primary' : 'text-gray-500'}`} />
                <span className={`font-medium ${method === 'upi' ? 'text-gray-900' : 'text-gray-600'}`}>UPI</span>
              </div>
            </label>

            {/* Credit Card Option */}
            <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${method === 'card' ? 'border-primary bg-orange-50/30' : 'border-gray-200 hover:border-gray-300'}`}>
              <input 
                type="radio" 
                name="payment" 
                className="w-4 h-4 text-primary focus:ring-primary accent-primary"
                checked={method === 'card'}
                onChange={() => setMethod('card')}
              />
              <div className="ml-4 flex items-center space-x-3">
                <CreditCard className={`w-5 h-5 ${method === 'card' ? 'text-primary' : 'text-gray-500'}`} />
                <span className={`font-medium ${method === 'card' ? 'text-gray-900' : 'text-gray-600'}`}>Credit/Debit Card</span>
              </div>
            </label>

            {/* COD Option */}
            <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${method === 'cod' ? 'border-primary bg-orange-50/30' : 'border-gray-200 hover:border-gray-300'}`}>
              <input 
                type="radio" 
                name="payment" 
                className="w-4 h-4 text-primary focus:ring-primary accent-primary"
                checked={method === 'cod'}
                onChange={() => setMethod('cod')}
              />
              <div className="ml-4 flex items-center space-x-3">
                <Banknote className={`w-5 h-5 ${method === 'cod' ? 'text-primary' : 'text-gray-500'}`} />
                <span className={`font-medium ${method === 'cod' ? 'text-gray-900' : 'text-gray-600'}`}>Cash on Delivery</span>
              </div>
            </label>
          </div>

          {/* Dynamic Content: UPI Input */}
          {method === 'upi' && (
            <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-100 animate-fade-in">
                <label className="block text-xs font-bold text-gray-500 mb-2">Enter UPI ID</label>
                <input 
                  type="text" 
                  value={upiId}
                  onChange={(e) => { setUpiId(e.target.value); setIsVerified(false); }}
                  placeholder="name@upi" 
                  className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none mb-3 bg-white text-gray-900"
                />
                <button 
                    onClick={handleVerify}
                    className={`w-full py-2.5 rounded-lg text-sm font-bold flex items-center justify-center space-x-2 transition-colors ${isVerified ? 'bg-green-600 text-white' : 'bg-secondary text-white hover:bg-orange-700'}`}
                >
                    {isVerified ? (
                        <>
                            <CheckCircle className="w-4 h-4" />
                            <span>Verified</span>
                        </>
                    ) : (
                        <span>Verify UPI</span>
                    )}
                </button>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-100 bg-white">
          <button 
            onClick={onPlaceOrder}
            disabled={method === 'upi' && !isVerified}
            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center space-x-2 transition-all ${
                (method === 'upi' && !isVerified) 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-primary text-white hover:bg-secondary hover:shadow-xl hover:-translate-y-0.5'
            }`}
          >
            <span>Place Order</span>
          </button>
        </div>

      </div>
    </div>
  );
};
