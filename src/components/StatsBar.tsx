import { Users, ShoppingBag, Star, Award } from 'lucide-react';

const stats = [
  { icon: Users, value: '+5000', label: 'عميل سعيد' },
  { icon: ShoppingBag, value: '+1200', label: 'حساب مُباع' },
  { icon: Star, value: '4.9/5', label: 'تقييم العملاء' },
  { icon: Award, value: '100%', label: 'ضمان موثوق' },
];

export default function StatsBar() {
  return (
    <section className="py-12 border-y border-white/10 bg-ink-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <stat.icon className="w-7 h-7 text-brand-400" />
              </div>
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-ink-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
