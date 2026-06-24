import { ShieldCheck, Zap, HeadphonesIcon, CreditCard, RefreshCw, Lock } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'ضمان كامل',
    desc: 'ضمان استرداد كامل خلال 24 ساعة في حال وجود أي مشكلة في الحساب',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
  },
  {
    icon: Zap,
    title: 'تسليم فوري',
    desc: 'استلم حسابك خلال دقائق بعد إتمام الطلب، دون انتظار',
    color: 'text-brand-400',
    bg: 'bg-brand-500/10',
  },
  {
    icon: Lock,
    title: 'تسليم آمن',
    desc: 'تسليم الحساب بطرق آمنة مع تغيير كامل لبيانات الدخول',
    color: 'text-accent-400',
    bg: 'bg-accent-500/10',
  },
  {
    icon: HeadphonesIcon,
    title: 'دعم 24/7',
    desc: 'فريق دعم متخصص متاح على مدار الساعة للرد على استفساراتك',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  {
    icon: CreditCard,
    title: 'دفع آمن',
    desc: 'طرق دفع متعددة وآمنة، مع حماية كاملة لبياناتك المالية',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  {
    icon: RefreshCw,
    title: 'استبدال سهل',
    desc: 'إمكانية استبدال الحساب خلال فترة محددة دون تعقيدات',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-sm font-medium mb-4">
            <ShieldCheck className="w-4 h-4" />
            لماذا تختارنا؟
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-3">
            نحن <span className="text-gradient">الأفضل</span> في هذا المجال
          </h2>
          <p className="text-ink-400 max-w-2xl mx-auto">
            نقدم لك تجربة شراء آمنة وموثوقة مع ضمانات شاملة
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-6 card-hover group"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-2">{feature.title}</h3>
              <p className="text-ink-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
