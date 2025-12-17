import React, { useState } from 'react';
import { 
  Camera, 
  ChevronRight, 
  Package, 
  Heart, 
  MapPin, 
  CreditCard, 
  Bell, 
  Moon, 
  Languages, 
  Headphones, 
  FileText, 
  ShieldCheck,
  LogOut,
  Edit2,
  Store,
  Lock // Changed from Fingerprint to Lock for clarity
} from 'lucide-react';
import { UserProfile } from '../types';

interface AccountViewProps {
  user: UserProfile;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  onAction: (msg: string) => void;
}

const AccountView: React.FC<AccountViewProps> = ({ user, onNavigate, onLogout, onAction }) => {
  // Local state for toggles (visual only for this demo)
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('English');

  const handleToggleNotification = () => {
    const newState = !notifications;
    setNotifications(newState);
    onAction(`Notifications ${newState ? 'enabled' : 'disabled'}`);
  };

  const handleToggleDarkMode = () => {
    const newState = !darkMode;
    setDarkMode(newState);
    onAction(`Dark mode ${newState ? 'enabled' : 'disabled'}`);
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    setLanguage(lang);
    onAction(`Language changed to ${lang}`);
  };

  return (
    <div className="pb-24 pt-4 bg-gray-50 min-h-screen relative">
      
      {/* Profile Card */}
      <div className="mx-4 bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4 relative z-10">
        <div className="flex flex-col items-center">
          <div className="relative mb-3">
            <div className="w-24 h-24 bg-gray-100 rounded-full overflow-hidden border-4 border-white shadow-md">
              <img 
                src={user.avatar} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <button 
              onClick={() => onAction('Feature coming soon: Camera')}
              className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg hover:bg-secondary transition-colors border-2 border-white cursor-pointer"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
          
          <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
          <p className="text-sm text-gray-500 mb-4">{user.email}</p>
          
          <button 
            onClick={() => onNavigate('edit-profile')}
            className="flex items-center space-x-2 px-6 py-2 border border-primary text-primary rounded-full text-sm font-semibold hover:bg-orange-50 transition-colors cursor-pointer"
          >
            <Edit2 className="w-3 h-3" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Menu Options */}
      <div className="mx-4 bg-white rounded-xl shadow-sm border border-gray-100 mb-4 overflow-hidden">
        <MenuItem 
          icon={Package} 
          label="My Orders" 
          color="text-orange-500" 
          onClick={() => onNavigate('orders')} 
        />
        <MenuItem 
          icon={Heart} 
          label="Wishlist" 
          color="text-red-500" 
          onClick={() => onNavigate('wishlist')} 
        />
        <MenuItem 
          icon={MapPin} 
          label="Saved Addresses" 
          color="text-blue-500" 
          onClick={() => onNavigate('addresses')} 
        />
        <MenuItem 
          icon={CreditCard} 
          label="Saved Payments" 
          color="text-green-500" 
          isLast 
          onClick={() => onNavigate('payments')} 
        />
      </div>

      {/* Settings */}
      <div className="mx-4 bg-white rounded-xl shadow-sm border border-gray-100 mb-4 p-4">
        <h3 className="font-bold text-gray-800 mb-4 text-base">Settings</h3>
        
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-50 p-2 rounded-full text-primary">
              <Bell className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-gray-700">Notifications</span>
          </div>
          <div 
            className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${notifications ? 'bg-primary' : 'bg-gray-200'}`}
            onClick={handleToggleNotification}
          >
            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm transition-all ${notifications ? 'left-6' : 'left-1'}`} />
          </div>
        </div>

        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-50 p-2 rounded-full text-primary">
              <Moon className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-gray-700">Dark Mode</span>
          </div>
          <div 
            className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${darkMode ? 'bg-primary' : 'bg-gray-200'}`}
            onClick={handleToggleDarkMode}
          >
            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm transition-all ${darkMode ? 'left-6' : 'left-1'}`} />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-50 p-2 rounded-full text-primary">
              <Languages className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-gray-700">Language</span>
          </div>
          <div className="relative">
            <select 
              value={language}
              onChange={handleLanguageChange}
              className="appearance-none bg-gray-50 border border-gray-200 rounded-lg py-1 px-3 pr-8 text-xs font-semibold text-gray-700 focus:outline-none focus:border-primary cursor-pointer"
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Spanish</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
               <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>
      </div>

      {/* Help & Support Grid */}
      <div className="mx-4 bg-white rounded-xl shadow-sm border border-gray-100 mb-6 p-4">
        <h3 className="font-bold text-gray-800 mb-4 text-base">Help & Support</h3>
        <div className="grid grid-cols-4 gap-2">
          <SupportItem 
            icon={Headphones} 
            label="Support" 
            onClick={() => onNavigate('support')} 
          />
          <SupportItem 
            icon={FileText} 
            label="FAQs" 
            onClick={() => onNavigate('faq')} 
          />
          <SupportItem 
            icon={ShieldCheck} 
            label="Privacy" 
            onClick={() => onNavigate('privacy')} 
          />
          <SupportItem 
            icon={Lock} 
            label="Admin" 
            onClick={() => onNavigate('admin-login')} 
          />
        </div>
      </div>

      {/* Logout */}
      <div className="mx-4 mb-8">
         <button 
           onClick={onLogout}
           className="w-full bg-red-50 text-red-500 font-bold py-3.5 rounded-xl flex items-center justify-center space-x-2 hover:bg-red-100 transition-colors active:scale-95 duration-200 cursor-pointer"
         >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
         </button>
         <p className="text-center text-xs text-gray-400 mt-4">App Version 1.0.0</p>
      </div>

    </div>
  );
};

interface MenuItemProps {
  icon: any;
  label: string;
  color: string;
  isLast?: boolean;
  onClick: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon: Icon, label, color, isLast = false, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer transition-colors ${!isLast ? 'border-b border-gray-50' : ''}`}
  >
    <div className="flex items-center space-x-4">
      <Icon className={`w-5 h-5 ${color}`} />
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </div>
    <ChevronRight className="w-4 h-4 text-gray-300" />
  </div>
);

interface SupportItemProps {
  icon: any;
  label: string;
  onClick: () => void;
}

const SupportItem: React.FC<SupportItemProps> = ({ icon: Icon, label, onClick }) => (
  <div 
    onClick={onClick}
    className="flex flex-col items-center justify-center p-3 text-center bg-gray-50 rounded-xl hover:bg-orange-50 cursor-pointer transition-colors group"
  >
    <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-gray-600 mb-2 group-hover:text-primary transition-colors">
      <Icon className="w-5 h-5" />
    </div>
    <span className="text-xs font-medium text-gray-600 leading-tight group-hover:text-gray-800 break-words w-full">{label}</span>
  </div>
);

export default AccountView;