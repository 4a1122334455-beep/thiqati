import { useState, useEffect, useCallback } from 'react';
import { supabase, type Product, type Category } from './lib/supabase';
import { CartProvider, useCart } from './lib/cart';
import Header from './components/Header';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import ProductsGrid from './components/ProductsGrid';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import Features from './components/Features';
import Footer from './components/Footer';

function StoreApp() {
  const { isOpen, closeCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          supabase.from('products').select('*').eq('is_active', true).order('created_at', { ascending: false }),
          supabase.from('categories').select('*').order('name'),
        ]);
        if (productsRes.data) setProducts(productsRes.data as Product[]);
        if (categoriesRes.data) setCategories(categoriesRes.data as Category[]);
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleNavigate = useCallback((section: string) => {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleShop = useCallback(() => {
    handleNavigate('products');
  }, [handleNavigate]);

  return (
    <div className="min-h-screen bg-ink-950">
      <Header onNavigate={handleNavigate} onSearch={setSearchQuery} />

      <main>
        <Hero onShop={handleShop} />
        <StatsBar />

        {loading ? (
          <div className="py-32 text-center">
            <div className="inline-block w-12 h-12 border-4 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
            <p className="text-ink-400 mt-4">جاري تحميل المنتجات...</p>
          </div>
        ) : (
          <ProductsGrid
            products={products}
            categories={categories}
            searchQuery={searchQuery}
            onSelectProduct={setSelectedProduct}
          />
        )}

        <Features />
      </main>

      <Footer />

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      <CartDrawer isOpen={isOpen} onClose={closeCart} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <StoreApp />
    </CartProvider>
  );
}
