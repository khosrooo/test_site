
import React from 'react';
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  Heart, 
  MessageSquare, 
  History, 
  ReceiptText, 
  Settings,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'داشبورد', icon: LayoutDashboard },
    { id: 'food-order', label: 'سفارش غذا', icon: UtensilsCrossed },
    { id: 'favorite', label: 'علاقه‌مندی‌ها', icon: Heart },
    { id: 'message', label: 'پیام‌ها', icon: MessageSquare },
    { id: 'order-history', label: 'تاریخچه سفارشات', icon: History },
    { id: 'bills', label: 'صورتحساب‌ها', icon: ReceiptText },
    { id: 'setting', label: 'تنظیمات', icon: Settings },
  ];

  return (
    <div className={`fixed inset-y-0 right-0 z-50 w-64 bg-white border-l border-slate-100 transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="flex flex-col h-full p-6">
        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
            <UtensilsCrossed className="text-white w-5 h-5" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-800">گو-میل<span className="text-amber-500">.</span></h1>
        </div>

        <nav className="flex-1 space-y-2 text-right">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-amber-500 text-white shadow-lg shadow-amber-200 font-semibold' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6">
          <div className="bg-amber-50 rounded-2xl p-4 relative overflow-hidden group border border-amber-100">
            <div className="relative z-10 text-right">
              <p className="text-xs font-semibold text-amber-600 mb-1">پنل ویژه</p>
              <h3 className="text-sm font-bold text-slate-800 mb-3">حساب خود را ارتقا دهید و تخفیف بگیرید</h3>
              <button className="w-full bg-white text-slate-800 font-bold py-2 px-4 rounded-xl text-xs shadow-sm hover:shadow-md transition-shadow">
                ارتقا کن
              </button>
            </div>
            <div className="absolute -left-4 -bottom-4 w-20 h-20 bg-amber-200 rounded-full opacity-30 blur-xl group-hover:scale-110 transition-transform"></div>
            <div className="absolute left-2 top-2">
              <Sparkles className="text-amber-400 w-4 h-4 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
