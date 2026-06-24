import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Gamepad2, Search } from 'lucide-react';
import { useCart } from '../lib/cart';

type HeaderProps = {
  onNavigate: (section: string) => void;
  onSearch: (query: string) => void;
};

export default function Header({ onNavigate, onSearch }: HeaderProps) {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'الرئيسية', id: 'home' },
    { label: 'المنتجات', id: 'products' },
    { label: 'الفئات', id: 'categories' },
    { label: 'لماذا نحن', id: 'features' },
    { label: 'تواصل معنا', id: 'contact' },
  ];

  const handleNav = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong shadow-lg py-2' : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* الشعار */}
        <button onClick={() => handleNav('home')} className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
            <Gamepad2 className="w-6 h-6 text-white" />
          </div>
          <div className="text-right">
            <div className="font-display font-extrabold text-lg leading-none text-white">ثقتي ستور</div>
            <div className="text-[10px] text-brand-300 leading-none mt-0.5">THIQATI STORE</div>
          </div>
        </button>

        {/* القائمة - سطح المكتب */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className="px-4 py-2 rounded-lg text-sm font-medium text-ink-200 hover:text-white hover:bg-white/5 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* البحث - سطح المكتب */}
        <div className="hidden md:flex items-center relative">
          <Search className="absolute right-3 w-4 h-4 text-ink-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              onSearch(e.target.value);
            }}
            placeholder="ابحث عن لعبة..."
            className="w-48 lg:w-64 pr-9 pl-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-ink-400 focus:outline-none focus:border-brand-500 focus:w-64 lg:focus:w-72 transition-all"
          />
        </div>

        {/* السلة */}
        <button
          onClick={openCart}
          className="relative p-2.5 rounded-lg bg-white/5 hover:bg-brand-500/20 border border-white/10 hover:border-brand-500/50 transition-colors"
          aria-label="السلة"
        >
          <ShoppingCart className="w-5 h-5 text-white" />
          {count > 0 && (
            <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-accent-500 text-white text-[10px] font-bold flex items-center justify-center animate-scale-in">
              {count}
            </span>
          )}
        </button>

        {/* زر القائمة - الجوال */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10"
          aria-label="القائمة"
        >
          {mobileOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
        </button>
      </div>

      {/* القائمة - الجوال */}
      {mobileOpen && (
        <div className="lg:hidden glass-strong border-t border-white/10 mt-2 animate-fade-in-up">
          <div className="px-4 py-4 space-y-2">
            <div className="relative mb-3">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  onSearch(e.target.value);
                }}
                placeholder="ابحث عن لعبة..."
                className="w-full pr-9 pl-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-ink-400 focus:outline-none focus:border-brand-500"
              />
            </div>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className="block w-full text-right px-4 py-3 rounded-lg text-sm font-medium text-ink-200 hover:text-white hover:bg-white/5 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
