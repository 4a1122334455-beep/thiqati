import { X, ShoppingCart, Star, ShieldCheck, Zap, CheckCircle2, Package } from 'lucide-react';
import type { Product } from '../lib/supabase';
import { useCart } from '../lib/cart';

type ProductModalProps = {
  product: Product | null;
  onClose: () => void;
};

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addItem } = useCart();

  if (!product) return null;

  const discount = product.old_price
    ? Math.round(((product.old_price - product.price) / product.old_price) * 100)
    : 0;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-ink-950/80 backdrop-blur-sm animate-fade-in-up"
      onClick={onClose}
    >
      <div
        className="glass-strong rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-card animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* زر الإغلاق */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-red-500/20 transition-colors"
          aria-label="إغلاق"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        <div className="grid md:grid-cols-2 gap-6 p-6">
          {/* الصورة */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-ink-900">
            {product.image_url ? (
              <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Package className="w-16 h-16 text-ink-600" />
              </div>
            )}
            {discount > 0 && (
              <span className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-red-500 text-white text-sm font-bold">
                خصم {discount}%
              </span>
            )}
          </div>

          {/* التفاصيل */}
          <div className="flex flex-col">
            {product.platform && (
              <span className="text-sm text-brand-300 font-medium mb-2">{product.platform}</span>
            )}
            <h2 className="font-display font-extrabold text-2xl text-white mb-3">{product.title}</h2>

            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-accent-500 text-accent-500" />
              ))}
              <span className="text-sm text-ink-400 mr-1">4.9 (120 تقييم)</span>
            </div>

            <p className="text-ink-300 leading-relaxed mb-4">{product.description}</p>

            {/* المعلومات */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {product.level && product.level !== 'N/A' && (
                <div className="glass rounded-xl p-3">
                  <div className="text-xs text-ink-400 mb-1">المستوى</div>
                  <div className="text-white font-bold">{product.level}</div>
                </div>
              )}
              <div className="glass rounded-xl p-3">
                <div className="text-xs text-ink-400 mb-1">المتوفر</div>
                <div className="text-white font-bold">{product.stock} حساب</div>
              </div>
            </div>

            {/* المميزات */}
            {product.features && product.features.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-bold text-white mb-2">المميزات:</h4>
                <ul className="space-y-2">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-ink-200">
                      <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* ضمانات */}
            <div className="flex gap-3 mb-6">
              <div className="flex items-center gap-2 text-xs text-ink-300">
                <ShieldCheck className="w-4 h-4 text-green-400" />
                ضمان كامل
              </div>
              <div className="flex items-center gap-2 text-xs text-ink-300">
                <Zap className="w-4 h-4 text-brand-400" />
                تسليم فوري
              </div>
            </div>

            {/* السعر وزر الشراء */}
            <div className="mt-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-display font-extrabold text-brand-400">
                  {product.price} <span className="text-lg">ر.س</span>
                </span>
                {product.old_price && (
                  <span className="text-lg text-ink-500 line-through">{product.old_price}</span>
                )}
              </div>

              <button
                onClick={() => {
                  addItem(product);
                  onClose();
                }}
                disabled={product.stock === 0}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <ShoppingCart className="w-5 h-5" />
                {product.stock === 0 ? 'نفذت الكمية' : 'أضف للسلة'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
