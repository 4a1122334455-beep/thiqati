import { useState, useMemo } from 'react';
import { ShoppingCart, Eye, Star, Flame, TrendingUp, Package } from 'lucide-react';
import type { Product, Category } from '../lib/supabase';
import { useCart } from '../lib/cart';

type ProductsGridProps = {
  products: Product[];
  categories: Category[];
  searchQuery: string;
  onSelectProduct: (product: Product) => void;
};

export default function ProductsGrid({ products, categories, searchQuery, onSelectProduct }: ProductsGridProps) {
  const { addItem } = useCart();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high'>('featured');

  const filtered = useMemo(() => {
    let result = [...products];

    if (activeCategory !== 'all') {
      const cat = categories.find((c) => c.slug === activeCategory);
      if (cat) result = result.filter((p) => p.category_id === cat.id);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.platform?.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    else result.sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0));

    return result;
  }, [products, categories, activeCategory, sortBy, searchQuery]);

  return (
    <section id="products" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* العنوان */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/30 text-accent-300 text-sm font-medium mb-4">
            <TrendingUp className="w-4 h-4" />
            الأكثر مبيعاً
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-3">
            تصفح <span className="text-gradient">حسابات الألعاب</span>
          </h2>
          <p className="text-ink-400 max-w-2xl mx-auto">
            مجموعة واسعة من حسابات الألعاب الأصلية بأفضل الأسعار وضمان كامل
          </p>
        </div>

        {/* الفئات */}
        <div id="categories" className="flex flex-wrap gap-2 justify-center mb-6">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeCategory === 'all'
                ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-glow'
                : 'glass text-ink-200 hover:text-white hover:bg-white/10'
            }`}
          >
            الكل
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeCategory === cat.slug
                  ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-glow'
                  : 'glass text-ink-200 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* شريط الفرز */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="text-sm text-ink-400">
            عرض <span className="text-white font-bold">{filtered.length}</span> منتج
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-ink-400">ترتيب:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-3 py-2 rounded-lg glass text-sm text-white focus:outline-none focus:border-brand-500 cursor-pointer"
            >
              <option value="featured" className="bg-ink-900">المميزة</option>
              <option value="price-low" className="bg-ink-900">السعر: الأقل</option>
              <option value="price-high" className="bg-ink-900">السعر: الأعلى</option>
            </select>
          </div>
        </div>

        {/* شبكة المنتجات */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-ink-500 mx-auto mb-4" />
            <p className="text-ink-400 text-lg">لا توجد منتجات مطابقة</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={() => addItem(product)}
                onView={() => onSelectProduct(product)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProductCard({
  product,
  onAdd,
  onView,
}: {
  product: Product;
  onAdd: () => void;
  onView: () => void;
}) {
  const discount = product.old_price
    ? Math.round(((product.old_price - product.price) / product.old_price) * 100)
    : 0;

  return (
    <div className="glass rounded-2xl overflow-hidden card-hover group flex flex-col">
      {/* الصورة */}
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-900">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="w-12 h-12 text-ink-600" />
          </div>
        )}

        {/* شارات */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {product.is_featured && (
            <span className="px-2.5 py-1 rounded-lg bg-accent-500/90 text-white text-xs font-bold flex items-center gap-1 backdrop-blur">
              <Flame className="w-3 h-3" />
              مميز
            </span>
          )}
          {discount > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-red-500/90 text-white text-xs font-bold backdrop-blur">
              -{discount}%
            </span>
          )}
        </div>

        {product.stock <= 2 && product.stock > 0 && (
          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-red-500/90 text-white text-xs font-bold backdrop-blur">
            باقي {product.stock} فقط
          </div>
        )}

        {product.stock === 0 && (
          <div className="absolute inset-0 bg-ink-950/70 flex items-center justify-center">
            <span className="px-4 py-2 rounded-lg bg-red-500 text-white font-bold">نفذت الكمية</span>
          </div>
        )}

        {/* زر العرض السريع */}
        <button
          onClick={onView}
          className="absolute inset-0 bg-ink-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
        >
          <span className="px-4 py-2 rounded-xl glass-strong text-white text-sm font-bold flex items-center gap-2">
            <Eye className="w-4 h-4" />
            عرض التفاصيل
          </span>
        </button>
      </div>

      {/* المحتوى */}
      <div className="p-4 flex flex-col flex-1">
        {product.platform && (
          <span className="text-xs text-brand-300 font-medium mb-1">{product.platform}</span>
        )}
        <h3 className="font-display font-bold text-white text-base mb-1 line-clamp-2">{product.title}</h3>

        {product.level && product.level !== 'N/A' && (
          <div className="text-xs text-ink-400 mb-2">المستوى: {product.level}</div>
        )}

        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-accent-500 text-accent-500" />
          ))}
          <span className="text-xs text-ink-400 mr-1">(4.9)</span>
        </div>

        <div className="flex items-center gap-2 mb-4 mt-auto">
          <span className="text-xl font-display font-extrabold text-brand-400">
            {product.price} <span className="text-sm">ر.س</span>
          </span>
          {product.old_price && (
            <span className="text-sm text-ink-500 line-through">{product.old_price}</span>
          )}
        </div>

        <button
          onClick={onAdd}
          disabled={product.stock === 0}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold text-sm flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <ShoppingCart className="w-4 h-4" />
          أضف للسلة
        </button>
      </div>
    </div>
  );
}
