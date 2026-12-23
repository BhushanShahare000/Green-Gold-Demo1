import { ShieldCheck, Sparkles, Truck, Award, PackageCheck } from 'lucide-react';

export default function TrustBadges() {
  const badges = [
    {
      icon: Award,
      title: '100% Mysore Heartwood',
      description: 'Authentic Santalum album aged 25+ years with high santalol oil density.',
    },
    {
      icon: PackageCheck,
      title: 'Eco-Kraft Freshness Seal',
      description: 'Ziplock pouches with aroma barrier to lock in native therapeutic vapors.',
    },
    {
      icon: Sparkles,
      title: 'Luxury Drawer Edition',
      description: 'Signature rigid black & gold slide-out box with satin ribbon pull.',
    },
    {
      icon: Truck,
      title: 'Free Shipping Over ₹500',
      description: 'Fast, secure insured courier delivery across all Indian pin codes.',
    },
    {
      icon: ShieldCheck,
      title: 'Green Gold Purity Guarantee',
      description: 'Zero synthetics, zero artificial fragrances, 100% lab certified.',
    },
  ];

  return (
    <section className="bg-white/90 py-10 px-4 sm:px-6 lg:px-8 border-y border-amber-900/10 shadow-xs">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5 text-center">
          {badges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#fdfcf9] border border-amber-200/80 shadow-xs hover:shadow-md hover:border-amber-400 transition-all duration-300 flex flex-col items-center"
              >
                <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-300/80 flex items-center justify-center text-amber-700 mb-3 shadow-xs">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-sm font-bold text-stone-900 mb-1">
                  {badge.title}
                </h4>
                <p className="text-[11px] text-stone-600 leading-relaxed">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
