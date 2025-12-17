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
  Lock
} from 'lucide-react';
import { UserProfile } from '../types';

interface AccountViewProps {
  user: UserProfile;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  onAction: (msg: string) => void;
}

const AccountView: React.FC<AccountViewProps> = ({ user, onNavigate, onLogout, onAction }) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="pb-24 pt-4 bg-gray-50 min-h-screen">
      {/* Profile Card */}
      <div className="mx-4 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-4 text-center">
        <div className="relative inline-block mb-4">
          <div className="w-24 h-24 bg-orange-50 rounded-full overflow-hidden border-4 border-white shadow-sm mx-auto">
            <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
          </div>
          <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg border-2 border-white">
            <Camera className="w-4 h-4" />
          </button>
        </div>
        <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
        <p className="text-sm text-gray-400 mb-4">{user.email}</p>
        <button 
          onClick={() => onNavigate('edit-profile')}
          className="px-6 py-2 border border-primary text-primary rounded-full text-xs font-bold uppercase tracking-wider hover:bg-orange-50 transition-colors"
        >
          Edit Profile
        </button>
      </div>

      {/* Main Menu */}
      <div className="mx-4 bg-white rounded-2xl shadow-sm border border-gray-100 mb-4 overflow-hidden">
        <MenuItem icon={Package} label="My Orders" color="text-blue-500" onClick={() => onNavigate('orders')} />
        <MenuItem icon={Heart} label="Wishlist" color="text-red-500" onClick={() => onNavigate('wishlist')} />
        <MenuItem icon={MapPin} label="Saved Addresses" color="text-green-500" onClick={() => onNavigate('addresses')} />
        <MenuItem icon={CreditCard} label="Saved Payments" color="text-purple-500" onClick={() => onNavigate('payments')} isLast />
      </div>

      {/* Help & Support Section */}
      <div className="mx-4 bg-white rounded-2xl shadow-sm border border-gray-100 mb-4 p-4">
        <h3 className="font-bold text-gray-800 mb-4 px-2">Help & Support</h3>
        <div className="grid grid-cols-4 gap-2">
          <SupportItem icon={Headphones} label="Support" onClick={() => onNavigate('support')} />
          <SupportItem icon={FileText} label="FAQs" onClick={() => onNavigate('faq')} />
          <SupportItem icon={ShieldCheck} label="Privacy" onClick={() => onNavigate('privacy')} />
          <SupportItem icon={Lock} label="Admin" onClick={() => onNavigate('admin-login')} />
        </div>
      </div>

      {/* Logout */}
      <div className="mx-4 mb-10">
        <button 
          onClick={onLogout}
          className="w-full bg-red-50 text-red-500 font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 hover:bg-red-100 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

const MenuItem = ({ icon: Icon, label, color, isLast, onClick }: any) => (
  <div 
    onClick={onClick}
    className={`flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer ${!isLast ? 'border-b border-gray-50' : ''}`}
  >
    <div className="flex items-center space-x-4">
      <div className={`p-2 rounded-lg bg-gray-50 ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-sm font-bold text-gray-700">{label}</span>
    </div>
    <ChevronRight className="w-4 h-4 text-gray-300" />
  </div>
);

const SupportItem = ({ icon: Icon, label, onClick }: any) => (
  <div onClick={onClick} className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-orange-50 cursor-pointer group transition-colors">
    <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-500 mb-2 group-hover:bg-white group-hover:text-primary group-hover:shadow-sm transition-all">
      <Icon className="w-6 h-6" />
    </div>
    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">{label}</span>
  </div>
);

export default AccountView;