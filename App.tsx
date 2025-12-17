import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import CategoryScroll from './components/CategoryScroll';
import Banner from './components/Banner';
import RecommendationSection from './components/RecommendationSection';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import CartView from './components/CartView';
import AccountView from './components/AccountView';
import AdminView from './components/AdminView'; // Import AdminView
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
import { PRODUCTS, USER_NAME } from './constants';
import { Product, CartItem, UserProfile } from './types';

const App: React.FC = () => {
  // --- State ---
  
  // Product State (Dynamic)
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('brandMallProducts');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [isBrandMall, setIsBrandMall] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Navigation State
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Sub-Navigation for Account Tab
  const [accountPage, setAccountPage] = useState<string | null>(null);

  // User State
  const [user, setUser] = useState<UserProfile>({
    name: "ADITYA",
    email: "john.doe@example.com",
    phone: "+91 98765 43210",
    avatar: "https://picsum.photos/200/200?random=100"
  });

  // UI Feedback
  const [toast, setToast] = useState({ show: false, message: '' });

  // Checkout State
  const [checkoutStep, setCheckoutStep] = useState<'none' | 'address' | 'payment'>('none');

  // --- Effects ---
  
  // Load cart from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('brandMallCart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save cart to local storage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('brandMallCart', JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  // Save products to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('brandMallProducts', JSON.stringify(products));
  }, [products]);

  // Hide toast after 2 seconds
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => setToast({ ...toast, show: false }), 2000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  // --- Handlers ---

  const showToast = (message: string) => {
    setToast({ show: true, message });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    // If searching, ensure we are on a view that shows products
    if (activeTab === 'cart' || activeTab === 'account') {
      setActiveTab('home');
    }
  };

  const toggleBrandMall = () => {
    setIsBrandMall(prev => !prev);
    if (!isBrandMall) {
        setToast({ show: true, message: 'Brand Mall Enabled: Premium items only!' });
    } else {
        setToast({ show: true, message: 'Brand Mall Disabled' });
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setAccountPage(null); // Reset account sub-navigation when switching tabs
    if (tab === 'home') {
      window.scrollTo(0, 0);
    }
  };

  const handleCategorySelect = (categoryLabel: string) => {
    if (selectedCategory === categoryLabel) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryLabel);
      if (activeTab !== 'home') setActiveTab('home');
    }
  };

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setToast({ show: true, message: `${product.name} added to cart!` });
  };

  const updateCartQuantity = (id: number, delta: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === id) {
          return { ...item, quantity: Math.max(0, item.quantity + delta) };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleBannerShopNow = () => {
      setSelectedCategory('Electronics');
      setToast({ show: true, message: 'Showing Electronics Deals' });
  };

  const handleViewAll = () => {
      setSearchTerm('');
      setSelectedCategory(null);
      setIsBrandMall(false);
      window.scrollTo(0, 0);
  };

  // --- Admin Handlers ---
  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
    showToast(`${newProduct.name} listed for sale!`);
  };

  const handleDeleteProduct = (id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast("Product removed from listing");
  };

  // --- Checkout Handlers ---
  
  const handleStartCheckout = () => {
    if (cart.length === 0) {
      showToast("Your cart is empty!");
      return;
    }
    setCheckoutStep('address');
  };

  const handleAddressSaved = () => {
    setCheckoutStep('payment');
  };

  const handleFinalPlaceOrder = () => {
    setCheckoutStep('none');
    setCart([]);
    setToast({ show: true, message: 'Order Placed Successfully! 🎉' });
    setActiveTab('home');
  };

  const handleCloseCheckout = () => {
    setCheckoutStep('none');
  };

  // --- Other Handlers ---

  const handleLogout = () => {
    showToast('Logged out successfully');
    setActiveTab('home');
    setAccountPage(null);
  };

  const handleUpdateProfile = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    showToast('Profile Updated Successfully');
    setAccountPage(null);
  };

  // --- Derived State ---

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      if (searchTerm && !p.name.toLowerCase().includes(searchTerm.toLowerCase()) && !p.category.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      if (selectedCategory && p.category !== selectedCategory) {
        return false;
      }
      if (isBrandMall && p.price < 1000) {
        return false;
      }
      return true;
    });
  }, [searchTerm, selectedCategory, isBrandMall, products]);

  const cartItemCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const totalCartAmount = useMemo(() => {
      return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cart]);

  // --- Render Views ---

  const renderContent = () => {
    if (activeTab === 'cart') {
      return (
        <CartView 
          cartItems={cart} 
          onUpdateQuantity={updateCartQuantity}
          onCheckout={() => setActiveTab('home')}
          onPlaceOrder={handleStartCheckout}
        />
      );
    }

    if (activeTab === 'account') {
      // Admin Login Route
      if (accountPage === 'admin-login') {
        return (
            <AdminLoginView 
                onBack={() => setAccountPage(null)} 
                onLoginSuccess={() => {
                    showToast('Welcome Back, Admin');
                    setAccountPage('admin');
                }} 
            />
        );
      }
      // Actual Admin Dashboard
      if (accountPage === 'admin') {
        return (
            <AdminView 
                onBack={() => setAccountPage(null)} 
                products={products}
                onAdd={handleAddProduct}
                onDelete={handleDeleteProduct}
            />
        );
      }
      if (accountPage === 'orders') return <OrdersView onBack={() => setAccountPage(null)} />;
      if (accountPage === 'wishlist') return <WishlistView onBack={() => setAccountPage(null)} products={products} onAddToCart={addToCart} />;
      if (accountPage === 'addresses') return <AddressesView onBack={() => setAccountPage(null)} />;
      if (accountPage === 'payments') return <PaymentsView onBack={() => setAccountPage(null)} />;
      if (accountPage === 'edit-profile') return <EditProfileView onBack={() => setAccountPage(null)} user={user} onSave={handleUpdateProfile} />;
      if (accountPage === 'support') return <InfoView onBack={() => setAccountPage(null)} title="Customer Support" content="Contact us at: support@brandmall.com\n\nCall us: 1800-123-4567\n(9 AM - 9 PM)" />;
      if (accountPage === 'faq') return <InfoView onBack={() => setAccountPage(null)} title="FAQs" content="Q: How do I return an item?\nA: Go to My Orders > Select Item > Return.\n\nQ: When will my refund be processed?\nA: Within 5-7 business days." />;
      if (accountPage === 'privacy') return <InfoView onBack={() => setAccountPage(null)} title="Privacy Policy" content="We value your privacy. We do not sell your data to third parties. Your data is secure with us." />;

      return (
        <AccountView 
          user={user} 
          onNavigate={(page) => setAccountPage(page)}
          onLogout={handleLogout}
          onAction={showToast}
        />
      );
    }

    // Default: Home View
    return (
      <>
        {!searchTerm && !selectedCategory && !isBrandMall && activeTab === 'home' && (
            <Banner onShopNow={handleBannerShopNow} />
        )}
        
        <main className="max-w-7xl mx-auto min-h-[50vh]">
          {(searchTerm || selectedCategory || isBrandMall) && (
            <div className="px-4 py-3 flex items-center space-x-2 text-sm text-gray-500">
              <span>Showing results for:</span>
              <span className="font-bold text-gray-800">
                {searchTerm && `"${searchTerm}"`}
                {selectedCategory && (searchTerm ? ` + ${selectedCategory}` : selectedCategory)}
                {isBrandMall && (searchTerm || selectedCategory ? " + Brand Mall" : "Brand Mall Items")}
              </span>
              {(searchTerm || selectedCategory || isBrandMall) && (
                <button 
                  onClick={handleViewAll}
                  className="text-primary underline ml-2"
                >
                  Clear all
                </button>
              )}
            </div>
          )}

          {filteredProducts.length > 0 ? (
            <div className={searchTerm || selectedCategory || isBrandMall ? "p-4" : ""}>
               {!searchTerm && !selectedCategory && !isBrandMall ? (
                 <RecommendationSection 
                   userName={user.name}
                   products={filteredProducts}
                   onAddToCart={addToCart}
                   onViewAll={handleViewAll}
                 />
               ) : (
                 <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                   {filteredProducts.map(product => (
                     <ProductCard 
                       key={product.id} 
                       product={product} 
                       onAddToCart={addToCart} 
                     />
                   ))}
                 </div>
               )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-gray-500">
              <p className="text-lg">No products found.</p>
              <button 
                onClick={handleViewAll}
                className="mt-4 text-primary font-semibold"
              >
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 relative">
      <Header 
        isBrandMall={isBrandMall} 
        onToggleBrandMall={toggleBrandMall}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
      />

      <CategoryScroll 
        selectedCategory={selectedCategory} 
        onSelectCategory={handleCategorySelect} 
      />

      {renderContent()}

      <Footer 
        cartItemCount={cartItemCount} 
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
      
      {/* Checkout Modals */}
      <AddressModal 
        isOpen={checkoutStep === 'address'} 
        onClose={handleCloseCheckout} 
        onSave={handleAddressSaved}
      />
      
      <PaymentModal 
        isOpen={checkoutStep === 'payment'} 
        onClose={handleCloseCheckout} 
        onPlaceOrder={handleFinalPlaceOrder}
        totalAmount={totalCartAmount}
      />

      <Toast message={toast.message} isVisible={toast.show} />
    </div>
  );
};

export default App;