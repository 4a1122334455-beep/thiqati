import { ShieldCheck, Zap, BadgeCheck, ArrowLeft, Star } from 'lucide-react';

type HeroProps = {
  onShop: () => void;
};

export default function Hero({ onShop }: HeroProps) {
  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden bg-aurora">
      {/* عناصر زخرفية */}
      <div className="absolute top-40 left-10 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* النص */}
          <div className="text-center lg:text-right animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-sm font-medium mb-6">
              <BadgeCheck className="w-4 h-4" />
              منصة موثوقة منذ 2024
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight text-white mb-6">
              حسابات الألعاب
              <br />
              <span className="text-gradient">بثقة وضمان كامل</span>
            </h1>

            <p className="text-lg text-ink-300 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              اشترِ حسابات ألعاب أصلية وموثوقة بأفضل الأسعار. ببجي، فري فاير، فورتنايت والمزيد — مع ضمان استرداد كامل وتسليم فوري.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <button
                onClick={onShop}
                className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold shadow-glow hover:shadow-card hover:scale-105 transition-all"
              >
                تصفح المنتجات
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </button>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl glass text-white font-bold hover:bg-white/10 transition-colors"
              >
                لماذا نحن؟
              </a>
            </div>

            {/* إحصائيات */}
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              {[
                { value: '+5000', label: 'عميل سعيد' },
                { value: '+1200', label: 'حساب مُباع' },
                { value: '4.9', label: 'تقييم العملاء' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-right">
                  <div className="font-display font-extrabold text-2xl text-white">{stat.value}</div>
                  <div className="text-xs text-ink-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* البطاقة الترويجية */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative glass-strong rounded-3xl p-6 shadow-card">
              {/* شارة الخصم */}
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-accent-500 flex items-center justify-center text-white font-display font-extrabold text-lg shadow-lg rotate-12">
                -25%
              </div>

              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-ink-900">
                <img
                  src="https://images.pexels.com/photos/7915538/pexels-photo-7915538.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="حساب ببجي مميز"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent-500 text-accent-500" />
                ))}
                <span className="text-xs text-ink-400 mr-1">(تقييم 4.9)</span>
              </div>

              <h3 className="font-display font-bold text-xl text-white mb-2">حساب ببجي ملكي لفل 80</h3>

              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl font-display font-extrabold text-brand-400">450 ر.س</span>
                <span className="text-sm text-ink-400 line-through">600 ر.س</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {['سكينات ملكية', 'UC 5000', 'ضمان كامل'].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={onShop}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-500 to-accent-600 text-white font-bold hover:scale-[1.02] transition-transform"
              >
                أضف للسلة
              </button>
            </div>

            {/* بطاقات الميزات العائمة */}
            <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-card hidden sm:block animate-float">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">ضمان كامل</div>
                  <div className="text-xs text-ink-400">استرداد خلال 24 ساعة</div>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -left-6 glass rounded-2xl p-4 shadow-card hidden sm:block animate-float" style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-500/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">تسليم فوري</div>
                  <div className="text-xs text-ink-400">خلال دقائق</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
