
import React, { useState } from 'react';
import { 
  Search, ChevronLeft, Star, Plus, Wand2, Loader2, 
  Trash2, MessageCircle, Clock, CheckCircle2, AlertCircle,
  FileText, Download, User, Bell, Shield, LogOut
} from 'lucide-react';
import { Category, Dish, RecentOrder, Message, Bill } from '../types';
import { getAIRecommendation } from '../services/geminiService';

interface MainContentProps {
  activeTab: string;
  onAddToCart: (dish: Dish) => void;
}

// Mock Data
const CATEGORIES: Category[] = [
  { id: 'bakery', name: 'نانوایی', icon: '🧁' },
  { id: 'burger', name: 'برگر', icon: '🍔' },
  { id: 'beverage', name: 'نوشیدنی', icon: '🥤' },
  { id: 'chicken', name: 'مرغ سوخاری', icon: '🍗' },
  { id: 'pizza', name: 'پیتزا', icon: '🍕' },
  { id: 'seafood', name: 'دریایی', icon: '🍤' },
];

const DISHES: Dish[] = [
  { id: '1', name: 'فیش برگر', price: 259000, rating: 4.8, image: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?auto=format&fit=crop&q=80&w=400', discount: '۱۵٪ تخفیف', category: 'burger' },
  { id: '2', name: 'بیف برگر ویژه', price: 349000, rating: 4.9, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400', discount: '۱۰٪ تخفیف', category: 'burger' },
  { id: '3', name: 'چیز برگر کلاسیک', price: 289000, rating: 4.7, image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=400', discount: '۱۵٪ تخفیف', category: 'burger' },
];

const RECENT_ORDERS: RecentOrder[] = [
  { id: 'r1', name: 'پیتزا پپرونی', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=400', date: 'دیروز', status: 'delivered', totalPrice: 450000 },
  { id: 'r2', name: 'نودل گوشت', image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80&w=400', date: '۲ روز پیش', status: 'delivered', totalPrice: 280000 },
  { id: 'r3', name: 'سالاد آسیایی', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400', date: '۱ هفته پیش', status: 'cancelled', totalPrice: 150000 },
];

const MESSAGES: Message[] = [
  { id: 'm1', sender: 'پشتیبانی گو-میل', text: 'سلام! چطور می‌توانم به شما کمک کنم؟', time: '۱۰:۳۰ ق.ظ', isMe: false, avatar: 'https://i.pravatar.cc/150?u=support' },
  { id: 'm2', sender: 'من', text: 'سلام، سفارشم هنوز نرسیده است.', time: '۱۰:۳۲ ق.ظ', isMe: true },
  { id: 'm3', sender: 'پشتیبانی گو-میل', text: 'ببخشید، پیک در راه است و تا ۵ دقیقه دیگر می‌رسد.', time: '۱۰:۳۵ ق.ظ', isMe: false, avatar: 'https://i.pravatar.cc/150?u=support' },
];

const BILLS: Bill[] = [
  { id: 'B-2023-001', date: '۱۴۰۲/۰۸/۱۲', amount: 890000, status: 'paid' },
  { id: 'B-2023-002', date: '۱۴۰۲/۰۸/۱۵', amount: 420000, status: 'paid' },
  { id: 'B-2023-003', date: '۱۴۰۲/۰۸/۲۰', amount: 1250000, status: 'unpaid' },
];

const MainContent: React.FC<MainContentProps> = ({ activeTab, onAddToCart }) => {
  const [aiLoading, setAiLoading] = useState(false);
  const [aiDish, setAiDish] = useState<Partial<Dish> | null>(null);

  const handleAIRecommend = async () => {
    setAiLoading(true);
    const result = await getAIRecommendation("یک وعده غذایی تند و ترکیبی مرا غافلگیر کن");
    if (result) {
      setAiDish({
        id: 'ai-' + Date.now(),
        name: result.name,
        price: result.price,
        rating: 5.0,
        image: `https://picsum.photos/seed/${result.name}/400/300`,
        category: 'پیشنهاد هوش مصنوعی'
      });
    }
    setAiLoading(false);
  };

  const renderHeader = (title: string, subtitle: string) => (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
        <p className="text-slate-400 text-sm">{subtitle}</p>
      </div>
      <div className="relative group w-full md:w-80">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-amber-500 transition-colors" />
        <input 
          type="text" 
          placeholder="جستجو در محتوا..." 
          className="w-full bg-white border border-slate-100 rounded-2xl py-3 pr-12 pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all shadow-sm"
        />
      </div>
    </header>
  );

  const renderDashboard = () => (
    <>
      {renderHeader("سلام، پاتریشیا", "خوش آمدید! غذای مورد علاقه خود را اینجا پیدا کنید.")}
      {/* Hero Banner */}
      <section className="relative h-48 lg:h-56 bg-amber-500 rounded-3xl mb-10 overflow-hidden shadow-lg shadow-amber-200">
        <div className="absolute inset-0 flex items-center px-6 lg:px-12 z-10">
          <div className="max-w-md">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 leading-tight">دریافت کوپن تخفیف تا ۲۰٪</h3>
            <p className="text-white/80 text-sm mb-4">هر روز از بهترین پیشنهادات روی غذاهای مورد علاقه خود لذت ببرید.</p>
            <button className="bg-white text-amber-600 font-bold px-6 py-2 rounded-xl text-sm hover:scale-105 transition-transform">دریافت کوپن</button>
          </div>
        </div>
        <div className="absolute left-0 top-0 h-full w-1/2 lg:w-1/3 overflow-hidden hidden md:block">
           <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800" className="object-cover h-full w-full opacity-60 mix-blend-overlay scale-125 -rotate-12" alt="Hero" />
        </div>
      </section>

      {/* Categories */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-lg font-bold text-slate-800">دسته‌بندی</h4>
          <button className="text-amber-500 text-sm font-semibold flex items-center gap-1">مشاهده همه <ChevronLeft size={16} /></button>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <button key={cat.id} className="bg-white border border-slate-50 p-4 rounded-2xl flex flex-col items-center gap-2 hover:shadow-md hover:-translate-y-1 transition-all group">
              <span className="text-3xl group-hover:scale-110 transition-transform">{cat.icon}</span>
              <span className="text-xs font-semibold text-slate-600">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">غذاهای محبوب {aiLoading && <Loader2 className="w-4 h-4 animate-spin text-amber-500" />}</h4>
          <div className="flex gap-4">
            <button onClick={handleAIRecommend} disabled={aiLoading} className="text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 border border-amber-200 hover:bg-amber-100"><Wand2 size={14} /> پیشنهاد هوشمند</button>
            <button className="text-amber-500 text-sm font-semibold flex items-center gap-1">مشاهده همه <ChevronLeft size={16} /></button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {aiDish && (
            <div className="bg-gradient-to-br from-indigo-50 to-white border-2 border-indigo-200 p-4 rounded-3xl shadow-sm relative group overflow-hidden animate-in fade-in zoom-in">
               <div className="absolute top-3 right-3 bg-indigo-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full z-10 shadow-lg">انتخاب هوشمند</div>
               <img src={aiDish.image} alt={aiDish.name} className="w-full h-40 object-cover rounded-2xl mb-4 group-hover:scale-105 transition-transform" />
               <h5 className="font-bold text-slate-800 line-clamp-1 mb-1">{aiDish.name}</h5>
               <div className="flex justify-between items-center">
                <p className="font-extrabold text-indigo-600 text-lg">{aiDish.price?.toLocaleString()} تومان</p>
                <button onClick={() => onAddToCart(aiDish as Dish)} className="bg-indigo-600 text-white p-2 rounded-xl"><Plus size={18} /></button>
              </div>
            </div>
          )}
          {DISHES.map((dish) => (
            <div key={dish.id} className="bg-white border border-slate-50 p-4 rounded-3xl shadow-sm group">
              <div className="overflow-hidden rounded-2xl mb-4 h-40">
                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <h5 className="font-bold text-slate-800 mb-1">{dish.name}</h5>
              <div className="flex justify-between items-center">
                <p className="font-extrabold text-slate-800 text-lg">{dish.price.toLocaleString()} تومان</p>
                <button onClick={() => onAddToCart(dish)} className="bg-amber-500 text-white p-2 rounded-xl"><Plus size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );

  const renderFoodOrder = () => (
    <>
      {renderHeader("سفارش غذا", "منوی کامل رستوران را اینجا ببینید.")}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 mb-8">
        <div className="flex flex-wrap gap-2 mb-8">
          {['همه', ...CATEGORIES.map(c => c.name)].map((filter, i) => (
            <button key={i} className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${i === 0 ? 'bg-amber-500 text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>
              {filter}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...DISHES, ...DISHES].map((dish, i) => (
            <div key={i} className="flex gap-4 p-4 border border-slate-50 rounded-2xl hover:border-amber-100 transition-colors group">
              <img src={dish.image} className="w-24 h-24 rounded-xl object-cover" />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h5 className="font-bold text-slate-800 text-sm">{dish.name}</h5>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-1">لورم ایپسوم متن ساختگی با تولید سادگی.</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-amber-500 text-sm">{dish.price.toLocaleString()}</span>
                  <button onClick={() => onAddToCart(dish)} className="p-1.5 bg-slate-50 rounded-lg group-hover:bg-amber-500 group-hover:text-white transition-all"><Plus size={16} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );

  const renderMessages = () => (
    <div className="h-full flex flex-col">
      {renderHeader("پیام‌ها", "گفتگو با پشتیبانی و اعلان‌های سیستم.")}
      <div className="flex-1 bg-white rounded-3xl border border-slate-100 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white">
              <MessageCircle size={20} />
            </div>
            <div>
              <h4 className="font-bold text-sm">پشتیبانی آنلاین</h4>
              <p className="text-[10px] text-green-500 font-bold">پاسخگو هستیم</p>
            </div>
          </div>
        </div>
        <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-slate-50/20">
          {MESSAGES.map((msg) => (
            <div key={msg.id} className={`flex ${msg.isMe ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
              {!msg.isMe && <img src={msg.avatar} className="w-8 h-8 rounded-full border border-white shadow-sm" />}
              <div className={`max-w-[70%] p-3 rounded-2xl text-sm ${msg.isMe ? 'bg-amber-500 text-white rounded-tr-none' : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'}`}>
                {msg.text}
                <p className={`text-[10px] mt-1 ${msg.isMe ? 'text-white/70' : 'text-slate-400'}`}>{msg.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 bg-white border-t border-slate-50">
          <div className="flex gap-2">
            <input type="text" placeholder="پیام خود را بنویسید..." className="flex-1 bg-slate-50 border-none rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-amber-500 outline-none" />
            <button className="bg-amber-500 text-white px-6 py-2 rounded-xl text-sm font-bold">ارسال</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOrderHistory = () => (
    <>
      {renderHeader("تاریخچه سفارشات", "لیست تمامی سفارشات قبلی شما.")}
      <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden">
        <table className="w-full text-right">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-100">
              <th className="p-6">غذا</th>
              <th className="p-6">تاریخ</th>
              <th className="p-6">قیمت کل</th>
              <th className="p-6">وضعیت</th>
              <th className="p-6">عملیات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {RECENT_ORDERS.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-6 flex items-center gap-3">
                  <img src={order.image} className="w-12 h-12 rounded-xl object-cover" />
                  <span className="font-bold text-slate-800 text-sm">{order.name}</span>
                </td>
                <td className="p-6 text-slate-400 text-sm">{order.date}</td>
                <td className="p-6 font-bold text-slate-800 text-sm">{order.totalPrice?.toLocaleString()} تومان</td>
                <td className="p-6">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 w-fit ${
                    order.status === 'delivered' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                  }`}>
                    {order.status === 'delivered' ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                    {order.status === 'delivered' ? 'تحویل شده' : 'لغو شده'}
                  </span>
                </td>
                <td className="p-6">
                  <button className="text-amber-500 text-xs font-bold hover:underline">مشاهده جزئیات</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderBills = () => (
    <>
      {renderHeader("صورتحساب‌ها", "مدیریت تراکنش‌ها و پرداخت‌ها.")}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BILLS.map((bill) => (
          <div key={bill.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-slate-50 rounded-2xl text-amber-500">
                <FileText size={24} />
              </div>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${bill.status === 'paid' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {bill.status === 'paid' ? 'پرداخت شده' : 'در انتظار'}
              </span>
            </div>
            <div>
              <h5 className="font-bold text-slate-800 text-sm">شناسه: {bill.id}</h5>
              <p className="text-xs text-slate-400 mt-1">تاریخ: {bill.date}</p>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-lg font-black text-slate-800">{bill.amount.toLocaleString()} <small className="text-[10px] font-normal">تومان</small></span>
              <button className="p-2 bg-slate-50 text-slate-400 rounded-xl hover:bg-amber-50 hover:text-amber-500 transition-all">
                <Download size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );

  const renderSettings = () => (
    <>
      {renderHeader("تنظیمات", "تنظیمات کاربری و اپلیکیشن.")}
      <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center gap-6">
          <div className="relative group">
            <img src="https://i.pravatar.cc/150?u=patricia" className="w-24 h-24 rounded-3xl object-cover border-4 border-slate-50" />
            <button className="absolute -bottom-2 -left-2 bg-amber-500 text-white p-2 rounded-xl shadow-lg border-2 border-white"><User size={16} /></button>
          </div>
          <div>
            <h4 className="text-xl font-bold text-slate-800">پاتریشیا ویلیامز</h4>
            <p className="text-slate-400 text-sm">patricia.w@example.com</p>
          </div>
        </div>
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">نام کامل</label>
              <input type="text" defaultValue="پاتریشیا ویلیامز" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-amber-500 outline-none" />
            </div>
            <div className="space-y-4">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">ایمیل</label>
              <input type="email" defaultValue="patricia.w@example.com" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-amber-500 outline-none" />
            </div>
          </div>
          <div className="pt-8 border-t border-slate-50 space-y-4">
            <h5 className="font-bold text-slate-800 flex items-center gap-2"><Bell size={18} /> نوتیفیکیشن‌ها</h5>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <span className="text-sm font-medium text-slate-600">اطلاع‌رسانی وضعیت سفارش</span>
              <div className="w-10 h-5 bg-amber-500 rounded-full relative"><div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full"></div></div>
            </div>
          </div>
          <div className="pt-8 flex gap-4">
            <button className="bg-amber-500 text-white px-8 py-3 rounded-2xl text-sm font-bold shadow-lg shadow-amber-200">ذخیره تغییرات</button>
            <button className="text-red-500 bg-red-50 px-8 py-3 rounded-2xl text-sm font-bold flex items-center gap-2"><LogOut size={18} /> خروج از حساب</button>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex-1 min-h-screen p-4 lg:p-8 lg:pr-72 lg:pl-[380px] text-right">
      {activeTab === 'dashboard' && renderDashboard()}
      {activeTab === 'food-order' && renderFoodOrder()}
      {activeTab === 'favorite' && (
        <>
          {renderHeader("علاقه‌مندی‌ها", "غذاهایی که دوست دارید در یک نگاه.")}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DISHES.slice(0, 2).map(dish => (
              <div key={dish.id} className="bg-white border border-slate-50 p-4 rounded-3xl shadow-sm group relative">
                <button className="absolute top-6 left-6 z-10 p-2 bg-white/80 backdrop-blur text-red-500 rounded-xl shadow-sm"><Trash2 size={16} /></button>
                <img src={dish.image} className="w-full h-40 object-cover rounded-2xl mb-4" />
                <h5 className="font-bold text-slate-800 mb-1">{dish.name}</h5>
                <p className="font-extrabold text-slate-800">{dish.price.toLocaleString()} تومان</p>
              </div>
            ))}
          </div>
        </>
      )}
      {activeTab === 'message' && renderMessages()}
      {activeTab === 'order-history' && renderOrderHistory()}
      {activeTab === 'bills' && renderBills()}
      {activeTab === 'setting' && renderSettings()}
    </div>
  );
};

export default MainContent;
