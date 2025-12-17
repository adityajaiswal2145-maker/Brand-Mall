import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Image as ImageIcon, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { CATEGORIES } from '../constants';

interface AdminViewProps {
  onBack: () => void;
  products: Product[];
  onAdd: (product: Product) => void;
  onDelete: (id: number) => void;
}

const AdminView: React.FC<AdminViewProps> = ({ onBack, products, onAdd, onDelete }) => {
  const [activeTab, setActiveTab] = useState<'add' | 'list'>('add');
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: CATEGORIES[0].label,
    image: 'https://picsum.photos/300/300?random=' + Math.floor(Math.random() * 1000),
    discount: '',
    originalPrice: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRandomImage = () => {
    setFormData(prev => ({
      ...prev,
      image: 'https://picsum.photos/300/300?random=' + Math.floor(Math.random() * 1000)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    const price = parseFloat(formData.price);
    const discount = formData.discount ? parseFloat(formData.discount) : 0;
    const originalPrice = formData.originalPrice 
        ? parseFloat(formData.originalPrice) 
        : (discount > 0 ? Math.round(price * (100 / (100 - discount))) : undefined);

    const newProduct: Product = {
      id: Date.now(), // Unique ID based on timestamp
      name: formData.name,
      price: price,
      category: formData.category,
      image: formData.image,
      rating: 4.5, // Default rating for new items
      reviews: 0,
      discount: discount || undefined,
      originalPrice: originalPrice
    };

    onAdd(newProduct);
    
    // Reset form
    setFormData({
      name: '',
      price: '',
      category: CATEGORIES[0].label,
      image: 'https://picsum.photos/300/300?random=' + Math.floor(Math.random() * 1000),
      discount: '',
      originalPrice: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white p-4 sticky top-0 z-20 shadow-sm border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h1 className="ml-2 text-lg font-bold text-gray-800">Seller Dashboard</h1>
          </div>
          <div className="text-xs font-semibold px-3 py-1 bg-orange-100 text-orange-700 rounded-full">
            Admin Mode
          </div>
        </div>

        {/* Tabs */}
        <div className="flex p-1 bg-gray-100 rounded-lg">
          <button 
            onClick={() => setActiveTab('add')}
            className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${activeTab === 'add' ? 'bg-white text-primary shadow-sm' : 'text-gray-500'}`}
          >
            Add Product
          </button>
          <button 
            onClick={() => setActiveTab('list')}
            className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${activeTab === 'list' ? 'bg-white text-primary shadow-sm' : 'text-gray-500'}`}
          >
            Manage Items ({products.length})
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'add' ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-50 bg-gray-50/50">
              <h2 className="font-bold text-gray-800">Add New Listing</h2>
              <p className="text-xs text-gray-500">Enter product details below</p>
            </div>
            
            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              {/* Image Preview */}
              <div className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
                 <div className="w-32 h-32 rounded-lg overflow-hidden shadow-sm mb-3 bg-white relative group">
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                 </div>
                 <div className="flex items-center gap-2 w-full">
                    <input 
                        type="text" 
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        placeholder="Image URL" 
                        className="flex-1 p-2 text-xs border border-gray-200 rounded-lg focus:border-primary outline-none"
                    />
                    <button 
                        type="button" 
                        onClick={handleRandomImage}
                        className="p-2 bg-white border border-gray-200 rounded-lg hover:border-primary text-primary transition-colors"
                        title="Generate Random Image"
                    >
                        <Sparkles className="w-4 h-4" />
                    </button>
                 </div>
              </div>

              {/* Basic Details */}
              <div className="space-y-3">
                <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1">Product Name</label>
                    <input 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        type="text" 
                        required
                        placeholder="e.g. Premium Cotton Shirt" 
                        className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-xs font-bold text-gray-600 mb-1">Price (₹)</label>
                        <input 
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            type="number" 
                            required
                            placeholder="999" 
                            className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-600 mb-1">Category</label>
                        <select 
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none bg-white transition-all"
                        >
                            {CATEGORIES.map(c => (
                                <option key={c.id} value={c.label}>{c.icon} {c.label}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-xs font-bold text-gray-600 mb-1">Discount % (Optional)</label>
                        <input 
                            name="discount"
                            value={formData.discount}
                            onChange={handleChange}
                            type="number" 
                            placeholder="20" 
                            className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-600 mb-1">MRP (Optional)</label>
                        <input 
                            name="originalPrice"
                            value={formData.originalPrice}
                            onChange={handleChange}
                            type="number" 
                            placeholder="1299" 
                            className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                    </div>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-primary text-white py-3.5 rounded-xl font-bold shadow-lg shadow-orange-200 hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center space-x-2 mt-2"
              >
                <Plus className="w-5 h-5" />
                <span>Publish Product</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-3">
            {products.length === 0 ? (
                <div className="text-center py-10 text-gray-400">
                    <p>No products available.</p>
                </div>
            ) : products.map((product) => (
              <div key={product.id} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
                <div className="w-16 h-16 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow min-w-0">
                  <h3 className="font-bold text-gray-800 text-sm truncate">{product.name}</h3>
                  <p className="text-xs text-gray-500 mb-1">{product.category}</p>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-primary text-sm">₹{product.price}</span>
                    {product.originalPrice && <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>}
                  </div>
                </div>
                <button 
                  onClick={() => onDelete(product.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                  title="Delete Product"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminView;