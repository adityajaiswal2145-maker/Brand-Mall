import React, { useState, useEffect, useMemo } from 'react';
import ReactDOM from 'react-dom/client';
import { 
  Search, ShoppingBag, Home, PlayCircle, LayoutGrid, User, ShoppingCart,
  Star, Minus, Plus, Trash2, Camera, ChevronRight, Package, Heart, 
  MapPin, CreditCard, Bell, Moon, Languages, Headphones, FileText, 
  ShieldCheck, LogOut, Edit2, Lock, ArrowLeft, Smartphone, Banknote, 
  CheckCircle, ChevronDown, AlertCircle, Sparkles
} from 'lucide-react';

// --- Types ---
interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
}

interface Category {
  id: number;
  label: string;
  icon: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
}

// --- Constants ---
const CATEGORIES: Category[] = [
  { id: 1, label: 'Grocery', icon: '🛒' },
  { id: 2, label: 'Fashion', icon: '👕' },
  { id: 3, label: 'Mobiles', icon: '📱' },
  { id: 4, label: 'Electronics', icon: '💻' },
  { id: 5, label: 'Home', icon: '🏠' },
  { id: 6, label: 'Beauty', icon: '💄' },
  { id: 7, label: 'Appliances', icon: '📺' },
  { id: 8, label: 'Toys', icon: '🧸' },
];

const INITIAL_PRODUCTS: Product[] = [
  { id: 1, name: "LuvLap Baby Diapers XL", price: 599, originalPrice: 999, discount: 40, category: "Grocery", image: "https://picsum.photos/300/300?random=1", rating: 4.5, reviews: 1240 },
  { id: 2, name: "Ergonomic Office Recliner", price: 12999, originalPrice: 18999, discount: 31, category: "Home", image: "https://picsum.photos/300/300?random=2", rating: 4.8, reviews: 85 },
  { id: 3, name: "Wireless Noise Cancelling Headphones", price: 2499, originalPrice: 4999, discount: 50, category: "Electronics", image: "https://picsum.photos/300/300?random=3", rating: 4.2, reviews: 3400 },
  { id: 4, name: "Cotton T-Shirt - Urban Vibe", price: 499, originalPrice: 999, discount: 50, category: "Fashion", image: "https://picsum.photos/300/300?random=4", rating: 4.0, reviews: 200 },
  { id: 5, name: "Smart Watch Series 5", price: 3999, originalPrice: 7999, discount: 50, category: "Gadgets", image: "https://picsum.photos/300/300?random=5", rating: 4.6, reviews: 890 },
  { id: 6, name: "Organic Green Tea", price: 250, originalPrice: 350, discount: 28, category: "Grocery", image: "https://picsum.photos/300/300?random=6", rating: 4.7, reviews: 150 }
];

// --- Components ---

const Header = ({ isBrandMall, onToggleBrandMall, searchTerm, onSearchChange }: any) => (
  <header className="sticky top-0 z-50 bg-white shadow-sm">
    <div className="flex items-center justify-between px-4 py-2 bg-primary text-white">
      <div className="flex items-center space-x-2">
        <ShoppingBag className="w-6 h-6" />
        <span className="font-bold text-lg">Brand Mall</span>
      </div>
      <button onClick={onToggleBrandMall} className={`flex items-center px-3 py-1 rounded-full text-xs font-semibold transition-all ${isBrandMall ? 'bg-white text-primary shadow-lg' : 'bg-orange-700 text-white opacity-80'}`}>
        {isBrandMall ? 'Brand Mall ON' : 'Brand Mall OFF'}
      </button>
    </div>
    <div className="p-3 bg-white">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          className="block w-full p-2.5 pl-10 text-sm text-gray-900 border border-gray-200 rounded-lg bg-gray-50 focus:ring-primary focus:border-primary outline-none"
          placeholder="Search for groceries, electronics..."
          value={searchTerm}
          onChange={onSearchChange}
        />
      </div>
    </div>
  </header>
);

const CategoryScroll = ({ selectedCategory, onSelectCategory }: any) => (
  <div className="py-4 bg-white border-b border-gray-100">
    <div className="flex overflow-x-auto no-scrollbar space-x-6 px-4 pb-2">
      {CATEGORIES.map((category) => (
        <button key={category.id} onClick={() => onSelectCategory(category.label)} className="flex flex-col items-center flex-shrink-0 cursor-pointer group">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-2 transition-all border ${selectedCategory === category.label ? 'bg-primary border-primary text-white scale-105 shadow-md' : 'bg-orange-50 border-orange-100'}`}>
            {category.icon}
          </div>
          <span className={`text-xs font-medium ${selectedCategory === category.label ? 'text-primary font-bold' : 'text-gray-600'}`}>{category.label}</span>
        </button>
      ))}
    </div>
  </div>
);

// Fix: Change ProductCard to use React.FC to properly handle standard props like 'key' in JSX.
const ProductCard: React.FC<{ product: Product; onAddToCart: (p: Product) => void }> = ({ product, onAddToCart }) => (
  <div className="bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col h-full relative overflow-hidden group">
    {product.discount && <span className="absolute top-2 left-2 bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm z-10">{product.discount}% OFF</span>}
    <div className="h-40 bg-gray-50 overflow-hidden"><img src={product.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt={product.name} /></div>
    <div className="p-3 flex flex-col flex-grow">
      <p className="text-[10px] text-gray-400 mb-1 uppercase tracking-wider font-bold">{product.category}</p>
      <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 flex-grow">{product.name}</h3>
      <div className="flex items-center mb-2">
        <div className="flex items-center bg-green-600 text-white px-1.5 py-0.5 rounded text-[10px] font-bold mr-2">
          <span>{product.rating}</span><Star className="w-2.5 h-2.5 ml-0.5 fill-current" />
        </div>
        <span className="text-xs text-gray-400">({product.reviews})</span>
      </div>
      <div className="flex items-center justify-between mt-auto">
        <div className="flex flex-col">
          <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
          {product.originalPrice && <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>}
        </div>
        <button onClick={() => onAddToCart(product)} className="bg-orange-50 text-primary border border-orange-200 hover:bg-primary hover:text-white transition-colors px-4 py-1.5 rounded-lg text-xs font-bold shadow-sm">ADD</button>
      </div>
    </div>
  </div>
);

const Toast = ({ message, isVisible }: { message: string, isVisible: boolean }) => (
  <div className={`fixed top-20 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-full shadow-2xl transition-all z-[100] flex items-center space-x-3 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}>
    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
    <span className="text-sm font-semibold">{message}</span>
  </div>
);

// --- Main App ---

const App = () => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('brandMallProducts');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeTab, setActiveTab] = useState('home');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isBrandMall, setIsBrandMall] = useState(false);
  const [accountPage, setAccountPage] = useState<string | null>(null);
  const [toast, setToast] = useState({ show: false, message: '' });
  const [user, setUser] = useState<UserProfile>({
    name: "ADITYA",
    email: "aditya@example.com",
    phone: "+91 99999 88888",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya"
  });

  useEffect(() => {
    const savedCart = localStorage.getItem('brandMallCart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem('brandMallCart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('brandMallProducts', JSON.stringify(products));
  }, [products]);

  const showToast = (message: string) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 2500);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`${product.name} added to cart!`);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item).filter(i => i.quantity > 0));
  };

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = !searchTerm || p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || p.category === selectedCategory;
      const matchesBrand = !isBrandMall || p.price >= 1000;
      return matchesSearch && matchesCategory && matchesBrand;
    });
  }, [products, searchTerm, selectedCategory, isBrandMall]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 select-none">
      <Header 
        isBrandMall={isBrandMall} 
        onToggleBrandMall={() => setIsBrandMall(!isBrandMall)}
        searchTerm={searchTerm}
        onSearchChange={(e: any) => setSearchTerm(e.target.value)}
      />

      {activeTab === 'home' && (
        <>
          <CategoryScroll selectedCategory={selectedCategory} onSelectCategory={(c: any) => setSelectedCategory(c === selectedCategory ? null : c)} />
          <main className="p-4">
            <h2 className="text-lg font-bold text-gray-800 mb-4">{user.name}, <span className="text-gray-400 font-normal">What are you looking for?</span></h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {filteredProducts.map(p => <ProductCard key={p.id} product={p} onAddToCart={addToCart} />)}
            </div>
          </main>
        </>
      )}

      {activeTab === 'cart' && (
        <div className="p-4">
          <h2 className="text-2xl font-bold mb-6">Shopping Cart ({cart.length})</h2>
          {cart.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
               <ShoppingBag className="w-16 h-16 mx-auto text-gray-200 mb-4" />
               <p className="text-gray-500">Your cart is empty.</p>
               <button onClick={() => setActiveTab('home')} className="mt-4 text-primary font-bold">Start Shopping</button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="bg-white p-3 rounded-xl shadow-sm flex gap-4">
                   <img src={item.image} className="w-20 h-20 object-cover rounded-lg" />
                   <div className="flex-grow">
                      <h3 className="text-sm font-bold line-clamp-1">{item.name}</h3>
                      <p className="text-xs text-gray-400 mb-2">₹{item.price}</p>
                      <div className="flex items-center justify-between">
                         <div className="flex items-center bg-gray-100 rounded-lg">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1.5"><Minus className="w-4 h-4" /></button>
                            <span className="px-3 font-bold text-sm">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1.5"><Plus className="w-4 h-4" /></button>
                         </div>
                         <span className="font-bold">₹{item.price * item.quantity}</span>
                      </div>
                   </div>
                </div>
              ))}
              <div className="bg-white p-5 rounded-2xl shadow-lg border border-orange-100 mt-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-500 font-medium">Subtotal</span>
                  <span className="text-2xl font-black text-gray-900">₹{totalAmount}</span>
                </div>
                <button onClick={() => showToast('Order placed successfully! 🎉')} className="w-full bg-primary text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-orange-100">PLACE ORDER</button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'account' && (
        <div className="p-4">
          <div className="bg-white p-6 rounded-3xl shadow-sm text-center mb-6">
            <img src={user.avatar} className="w-24 h-24 rounded-full mx-auto border-4 border-orange-50 mb-4" />
            <h2 className="text-2xl font-black text-gray-800">{user.name}</h2>
            <p className="text-sm text-gray-400">{user.email}</p>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
             <div onClick={() => setAccountPage('admin-login')} className="flex items-center justify-between p-4 border-b border-gray-50 hover:bg-orange-50 cursor-pointer transition-colors">
                <div className="flex items-center space-x-3 text-gray-700">
                  <Lock className="w-5 h-5" />
                  <span className="font-bold">Admin Portal</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300" />
             </div>
             <div className="flex items-center justify-between p-4 border-b border-gray-50 hover:bg-orange-50 cursor-pointer">
                <div className="flex items-center space-x-3 text-gray-700">
                  <Package className="w-5 h-5" />
                  <span className="font-bold">My Orders</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300" />
             </div>
             <div className="flex items-center justify-between p-4 hover:bg-red-50 text-red-500 cursor-pointer">
                <div className="flex items-center space-x-3">
                  <LogOut className="w-5 h-5" />
                  <span className="font-bold">Logout</span>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Footer Navigation */}
      <nav className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-lg border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center space-y-1 ${activeTab === 'home' ? 'text-primary' : 'text-gray-400'}`}>
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button onClick={() => setActiveTab('cart')} className={`relative flex flex-col items-center space-y-1 ${activeTab === 'cart' ? 'text-primary' : 'text-gray-400'}`}>
          <ShoppingCart className="w-6 h-6" />
          {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full animate-bounce">{cartCount}</span>}
          <span className="text-[10px] font-bold">Cart</span>
        </button>
        <button onClick={() => setActiveTab('account')} className={`flex flex-col items-center space-y-1 ${activeTab === 'account' ? 'text-primary' : 'text-gray-400'}`}>
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </nav>

      <Toast message={toast.message} isVisible={toast.show} />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);
