
import React from 'react';
import { 
  Bell, 
  Settings, 
  MapPin, 
  CreditCard, 
  ChevronLeft, 
  ArrowUpLeft, 
  Wallet
} from 'lucide-react';
import { CartItem } from '../types';

interface RightPanelProps {
  cart: CartItem[];
  onRemoveItem: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

const RightPanel: React.FC<RightPanelProps> = ({ cart, onRemoveItem, onUpdateQuantity }) => {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const serviceFee = subtotal > 0 ? 5000 : 0;
  const total = subtotal + serviceFee;

  return (
    <div className="hidden lg:flex fixed top-0 left-0 w-[380px] h-screen bg-white border-r border-slate-100 p-8 flex-col gap-8 overflow-y-auto z-40 text-right">
      {/* Top Icons */}
      <div className="flex items-center justify-between flex-row-reverse">
        <div className="flex gap-4 flex-row-reverse">
          <button className="w-10 h-10 bg-slate-50 text-slate-500 rounded-xl flex items-center justify-center hover:bg-amber-50 hover:text-amber-600 transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2 left-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <button className="w-10 h-10 bg-slate-50 text-slate-500 rounded-xl flex items-center justify-center hover:bg-amber-50 hover:text-amber-600 transition-colors">
            <Settings size={20} />
          </button>
        </div>
        <div className="flex items-center gap-3">
          <img src="https://i.pravatar.cc/150?u=patricia" alt="Profile" className="w-10 h-10 rounded-xl border-2 border-slate-100 shadow-sm" />
        </div>
      </div>

      {/* Your Balance Card */}
      <section>
        <h4 className="text-lg font-bold text-slate-800 mb-4">موجودی شما</h4>
        <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-6 rounded-3xl text-white relative overflow-hidden shadow-xl shadow-amber-100">
          <div className="relative z-10">
            <p className="text-white/80 text-xs font-bold uppercase tracking-wider mb-2">کل موجودی</p>
            <div className="flex items-center justify-between flex-row-reverse">
              <h3 className="text-3xl font-black">۱,۲۰۴,۰۰۰ تومان</h3>
              <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                <Wallet className="w-6 h-6" />
              </div>
            </div>
            <div className="mt-6 flex gap-3 flex-row-reverse">
              <button className="flex-1 bg-white text-amber-600 py-3 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 hover:bg-amber-50 transition-colors">
                <ArrowUpLeft size={14} /> شارژ حساب
              </button>
              <button className="flex-1 bg-white/20 backdrop-blur-md text-white py-3 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 hover:bg-white/30 transition-colors">
                <CreditCard size={14} /> انتقال
              </button>
            </div>
          </div>
          <div className="absolute -left-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Address */}
      <section>
        <div className="flex items-center justify-between mb-4 flex-row-reverse">
          <h4 className="text-sm font-bold text-slate-800">آدرس شما</h4>
          <button className="text-amber-500 text-xs font-bold hover:underline">تغییر</button>
        </div>
        <div className="flex items-start gap-4 mb-4 flex-row-reverse">
          <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center shrink-0">
            <MapPin className="text-amber-500 w-5 h-5" />
          </div>
          <div className="text-right">
            <h5 className="font-bold text-slate-800 text-sm">خیابان ولیعصر، پلاک ۲۳</h5>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ.</p>
          </div>
        </div>
        <div className="flex gap-2 flex-row-reverse">
          <button className="flex-1 bg-slate-50 text-slate-600 text-[10px] font-bold py-2 rounded-lg border border-slate-100 hover:bg-white transition-colors">جزئیات بیشتر</button>
          <button className="flex-1 bg-slate-50 text-slate-600 text-[10px] font-bold py-2 rounded-lg border border-slate-100 hover:bg-white transition-colors">افزودن یادداشت</button>
        </div>
      </section>

      {/* Order Menu */}
      <section className="flex-1 flex flex-col ">
        <h4 className="text-lg font-bold text-slate-800 mb-4">منوی سفارش</h4>
        <div className="flex-1 overflow-y-auto pl-2 space-y-4 mb-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-center opacity-40">
              <UtensilsCrossed size={48} className="mb-2" />
              <p className="text-sm font-medium">سبد خرید شما خالی است</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 group flex-row-reverse">
                <img src={item.image} alt={item.name} className="w-14 h-14 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform" />
                <div className="flex-1 text-right">
                  <h5 className="font-bold text-slate-800 text-sm line-clamp-1">{item.name}</h5>
                  <p className="text-xs text-slate-400 font-semibold">{item.quantity} عدد</p>
                </div>
                <div className="text-left">
                  <p className="font-bold text-slate-800 text-sm">{(item.price * item.quantity).toLocaleString()}</p>
                  <div className="flex gap-2 mt-1 flex-row-reverse">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-5 h-5 bg-slate-100 text-slate-600 rounded flex items-center justify-center text-xs font-bold hover:bg-amber-100 hover:text-amber-600"
                    >
                      +
                    </button>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-5 h-5 bg-slate-100 text-slate-600 rounded flex items-center justify-center text-xs font-bold hover:bg-amber-100 hover:text-amber-600"
                    >
                      -
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Totals */}
        <div className="space-y-3 pt-4 border-t border-slate-50">
          <div className="flex items-center justify-between text-sm flex-row-reverse">
            <span className="text-slate-400 font-medium">هزینه سرویس</span>
            <span className="text-slate-800 font-bold">+{serviceFee.toLocaleString()} تومان</span>
          </div>
          <div className="flex items-center justify-between text-lg mb-2 flex-row-reverse">
            <span className="text-slate-800 font-bold">مجموع کل</span>
            <span className="text-amber-500 font-black">{total.toLocaleString()} تومان</span>
          </div>
          
          <div className="relative mb-4">
             <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl flex items-center justify-between cursor-pointer hover:bg-amber-50 transition-colors flex-row-reverse">
                <div className="flex items-center gap-3 flex-row-reverse">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-amber-500 shadow-sm">
                    <CreditCard size={16} />
                  </div>
                  <span className="text-xs font-bold text-slate-600">کد تخفیف دارید؟</span>
                </div>
                <ChevronLeft size={16} className="text-slate-400" />
             </div>
          </div>

          <button className="w-full bg-amber-500 text-white font-black py-4 rounded-2xl shadow-xl shadow-amber-200 hover:bg-amber-600 transition-all hover:scale-[1.02] active:scale-95">
            ثبت و پرداخت نهایی
          </button>
        </div>
      </section>
    </div>
  );
};

const UtensilsCrossed = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m3 2 7 7" /><path d="m3 5 7 7" /><path d="m20 9 5 5-1 1-6-6Z" /><path d="M15 21 5 11" /><path d="M22 2 2 22" />
  </svg>
);

export default RightPanel;
