import { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useCart } from '../lib/cart';
import { supabase } from '../lib/supabase';

type CartDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      setError('الرجاء إدخال الاسم والبريد الإلكتروني');
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      const { error: dbError } = await supabase.from('orders').insert({
        customer_name: form.name,
        customer_email: form.email,
        customer_phone: form.phone || null,
        items: items.map((i) => ({ product: i.product, quantity: i.quantity })),
        total,
        status: 'pending',
      });

      if (dbError) throw dbError;

      setSuccess(true);
      clearCart();
      setTimeout(() => {
        setSuccess(false);
        setCheckoutMode(false);
        setForm({ name: '', email: '', phone: '' });
        onClose();
      }, 2500);
    } catch (err) {
      setError('حدث خطأ أثناء إرسال الطلب. حاول مرة أخرى.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex justify-start">
      {/* الخلفية */}
      <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" onClick={onClose} />

      {/* اللوحة */}
      <div className="relative w-full max-w-md glass-strong h-full shadow-card animate-fade-in-up flex flex-col">
        {/* الرأس */}
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-brand-400" />
            <h2 className="font-display font-bold text-lg text-white">
              {checkoutMode ? 'إتمام الطلب' : 'سلة التسوق'}
            </h2>
          </div>
          <button
            onClick={() => {
              if (checkoutMode) setCheckoutMode(false);
              else onClose();
            }}
            className="w-9 h-9 rounded-lg glass flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* المحتوى */}
        {success ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-4 animate-scale-in">
              <CheckCircle2 className="w-10 h-10 text-green-400" />
            </div>
            <h3 className="font-display font-bold text-xl text-white mb-2">تم استلام طلبك!</h3>
            <p className="text-ink-400">سنتواصل معك قريباً لتسليم الحساب.</p>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <ShoppingBag className="w-10 h-10 text-ink-500" />
            </div>
            <h3 className="font-display font-bold text-lg text-white mb-2">السلة فارغة</h3>
            <p className="text-ink-400 mb-6">أضف بعض المنتجات للبدء</p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-brand-500 text-white font-bold hover:bg-brand-600 transition-colors"
            >
              تصفح المنتجات
            </button>
          </div>
        ) : checkoutMode ? (
          /* نموذج الدفع */
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
            <div>
              <label className="block text-sm text-ink-300 mb-1.5">الاسم الكامل *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-ink-500 focus:outline-none focus:border-brand-500"
                placeholder="أدخل اسمك"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-ink-300 mb-1.5">البريد الإلكتروني *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-ink-500 focus:outline-none focus:border-brand-500"
                placeholder="example@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-ink-300 mb-1.5">رقم الهاتف (اختياري)</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-ink-500 focus:outline-none focus:border-brand-500"
                placeholder="+966 5x xxx xxxx"
              />
            </div>

            {/* ملخص الطلب */}
            <div className="glass rounded-xl p-4 space-y-2">
              <h4 className="text-sm font-bold text-white mb-2">ملخص الطلب</h4>
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="text-ink-300">{item.product.title} × {item.quantity}</span>
                  <span className="text-white font-medium">{(item.product.price * item.quantity).toFixed(0)} ر.س</span>
                </div>
              ))}
              <div className="border-t border-white/10 pt-2 flex justify-between">
                <span className="text-white font-bold">الإجمالي</span>
                <span className="text-brand-400 font-display font-extrabold">{total.toFixed(0)} ر.س</span>
              </div>
            </div>

            {error && (
              <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform disabled:opacity-50"
            >
              {submitting ? 'جاري الإرسال...' : 'تأكيد الطلب'}
              <CheckCircle2 className="w-5 h-5" />
            </button>
          </form>
        ) : (
          /* قائمة السلة */
          <>
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {items.map((item) => (
                <div key={item.product.id} className="glass rounded-2xl p-3 flex gap-3">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-ink-900 flex-shrink-0">
                    {item.product.image_url && (
                      <img src={item.product.image_url} alt={item.product.title} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-white text-sm line-clamp-1">{item.product.title}</h4>
                    <div className="text-brand-400 font-bold text-sm mb-2">{item.product.price} ر.س</div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, -1)}
                        className="w-7 h-7 rounded-lg glass flex items-center justify-center hover:bg-white/10"
                      >
                        <Minus className="w-3.5 h-3.5 text-white" />
                      </button>
                      <span className="text-white font-bold w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, 1)}
                        className="w-7 h-7 rounded-lg glass flex items-center justify-center hover:bg-white/10"
                      >
                        <Plus className="w-3.5 h-3.5 text-white" />
                      </button>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="w-7 h-7 rounded-lg bg-red-500/10 flex items-center justify-center hover:bg-red-500/20 mr-auto"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-400" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* الإجمالي */}
            <div className="p-5 border-t border-white/10 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-ink-300">الإجمالي</span>
                <span className="text-2xl font-display font-extrabold text-brand-400">{total.toFixed(0)} ر.س</span>
              </div>
              <button
                onClick={() => setCheckoutMode(true)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
              >
                إتمام الطلب
                <ArrowLeft className="w-5 h-5" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
