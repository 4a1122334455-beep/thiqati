import { Gamepad2, Mail, Phone, MapPin, Send, Twitter, Instagram, Youtube, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer id="contact" className="relative bg-ink-950 border-t border-white/10">
      {/* قسم النشرة البريدية */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 border-b border-white/10">
        <div className="glass-strong rounded-3xl p-8 text-center">
          <h3 className="font-display font-extrabold text-2xl text-white mb-2">
            اشترك في النشرة البريدية
          </h3>
          <p className="text-ink-400 mb-6">احصل على آخر العروض والخصومات الحصرية مباشرة في بريدك</p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="بريدك الإلكتروني"
              required
              className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-ink-500 focus:outline-none focus:border-brand-500"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform"
            >
              {subscribed ? 'تم الاشتراك!' : 'اشترك'}
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* المحتوى الرئيسي */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* العمود الأول - الشعار */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
                <Gamepad2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-display font-extrabold text-lg text-white">ثقتي ستور</div>
                <div className="text-[10px] text-brand-300">THIQATI STORE</div>
              </div>
            </div>
            <p className="text-ink-400 text-sm leading-relaxed mb-4">
              منصة موثوقة لبيع وشراء حسابات الألعاب الأصلية بأفضل الأسعار وضمان كامل.
            </p>
            <div className="flex gap-2">
              {[Twitter, Instagram, Youtube, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center hover:bg-brand-500/20 hover:border-brand-500/50 transition-colors"
                >
                  <Icon className="w-4 h-4 text-ink-300 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* العمود الثاني - روابط سريعة */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              {['الرئيسية', 'المنتجات', 'الفئات', 'لماذا نحن', 'تواصل معنا'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-ink-400 hover:text-brand-300 text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الثالث - الفئات */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">الفئات</h4>
            <ul className="space-y-2">
              {['ببجي', 'فري فاير', 'فورتنايت', 'كول أوف ديوتي', 'ماين كرافت'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-ink-400 hover:text-brand-300 text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الرابع - تواصل */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">تواصل معنا</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-ink-400">
                <Mail className="w-4 h-4 text-brand-400" />
                support@thiqati.store
              </li>
              <li className="flex items-center gap-2 text-sm text-ink-400">
                <Phone className="w-4 h-4 text-brand-400" />
                +966 5x xxx xxxx
              </li>
              <li className="flex items-center gap-2 text-sm text-ink-400">
                <MapPin className="w-4 h-4 text-brand-400" />
                الرياض، المملكة العربية السعودية
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* الشريط السفلي */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-ink-500 text-sm">
            © 2024 ثقتي ستور. جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-4 text-sm text-ink-500">
            <a href="#" className="hover:text-brand-300 transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-brand-300 transition-colors">الشروط والأحكام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
