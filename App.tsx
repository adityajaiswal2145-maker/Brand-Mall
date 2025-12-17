import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import CategoryScroll from './components/CategoryScroll';
import Banner from './components/Banner';
import RecommendationSection from './components/RecommendationSection';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import CartView from './components/CartView';
import AccountView from './components/AccountView';
import AdminView from './components/AdminView';
import Toast from './components/Toast';
import { AddressModal, PaymentModal } from './components/CheckoutFlow';
import { 
  OrdersView, 
  WishlistView, 
  AddressesView, 
  PaymentsView, 
  EditProfileView, 
  InfoView,
  AdminLoginView 
} from './components/AccountPages';
import { PRODUCTS } from './constants';
import { Product, CartItem, UserProfile } from './types';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('brandMallProducts');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [isBrandMall, setIsBrandMall] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [accountPage, setAccountPage] = useState<string | null>(null);
  const [toast, setToast] = useState({ show: false, message: '' });
  const [checkoutStep, setCheckoutStep] = useState<'none' | 'address' | 'payment'>('none');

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

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setAccountPage(null);
    window.scrollTo(0, 0);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`${product.name} added to cart!`);
  };

  const updateCartQuantity = (id: number, delta: number) => {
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

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const renderContent = () => {
    if (activeTab === 'cart') {
      return (
        <CartView 
          cartItems={cart} 
          onUpdateQuantity={updateCartQuantity}
          onCheckout={() => setActiveTab('home')}
          onPlaceOrder={() => setCheckoutStep('address')}
        />
      );
    }

    if (activeTab === 'account') {
      if (accountPage === 'admin-login') return <AdminLoginView onBack={() => setAccountPage(null)} onLoginSuccess={() => setAccountPage('admin')} />;
      if (accountPage === 'admin') return <AdminView onBack={() => setAccountPage(null)} products={products} onAdd={(p) => setProducts([p, ...products])} onDelete={(id) => setProducts(products.filter(x => x.id !== id))} />;
      if (accountPage === 'orders') return <OrdersView onBack={() => setAccountPage(null)} />;
      if (accountPage === 'wishlist') return <WishlistView onBack={() => setAccountPage(null)} products={products} onAddToCart={addToCart} />;
      if (accountPage === 'addresses') return <AddressesView onBack={() => setAccountPage(null)} />;
      if (accountPage === 'payments') return <PaymentsView onBack={() => setAccountPage(null)} />;
      if (accountPage === 'edit-profile') return <EditProfileView onBack={() => setAccountPage(null)} user={user} onSave={(u) => { setUser(u); setAccountPage(null); showToast('Profile Updated'); }} />;
      
      return <AccountView user={user} onNavigate={setAccountPage} onLogout={() => showToast('Logged out')} onAction={showToast} />;
    }

    return (
      <div className="animate-fade-in">
        {!searchTerm && !selectedCategory && <Banner onShopNow={() => setSelectedCategory('Electronics')} />}
        <main className="p-4 max-w-7xl mx-auto min-h-[60vh]">
          {!searchTerm && !selectedCategory && !isBrandMall ? (
            <RecommendationSection userName={user.name} products={filteredProducts} onAddToCart={addToCart} onViewAll={() => setSearchTerm('')} />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {filteredProducts.map(p => <ProductCard key={p.id} product={p} onAddToCart={addToCart} />)}
            </div>
          )}
        </main>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 overflow-x-hidden">
      <Header isBrandMall={isBrandMall} onToggleBrandMall={() => setIsBrandMall(!isBrandMall)} searchTerm={searchTerm} onSearchChange={(e) => setSearchTerm(e.target.value)} />
      <CategoryScroll selectedCategory={selectedCategory} onSelectCategory={(c) => setSelectedCategory(c === selectedCategory ? null : c)} />
      {renderContent()}
      <Footer cartItemCount={cartItemCount} activeTab={activeTab} onTabChange={handleTabChange} />
      <AddressModal isOpen={checkoutStep === 'address'} onClose={() => setCheckoutStep('none')} onSave={() => setCheckoutStep('payment')} />
      <PaymentModal isOpen={checkoutStep === 'payment'} onClose={() => setCheckoutStep('none')} totalAmount={totalAmount} onPlaceOrder={() => { setCheckoutStep('none'); setCart([]); showToast('Order Placed! 🎉'); setActiveTab('home'); }} />
      <Toast message={toast.message} isVisible={toast.show} />
    </div>
  );
};

export default App;