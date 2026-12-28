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
      description: 'Signature rigid obsidian & gold slide-out box with satin ribbon pull.',
    },
    {
      icon: Truck,
      title: 'Free Shipping Over ₹500',
      description: 'Fast, secure insured courier delivery across all Indian pin codes.',
    },
    {
      icon: ShieldCheck,
      title: 'Lab-Certified Purity',
      description: 'Zero synthetics, zero artificial fragrances, GCMS purity tested.',
    },
  ];

  return (
    <section className="bg-white/95 py-10 px-4 sm:px-6 lg:px-8 border-y border-[#e6dac3]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5 text-center">
          {badges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#fcfbf7] border border-[#e6dac3] shadow-xs hover:shadow-md hover:border-[#c89b3c] transition-all duration-300 flex flex-col items-center"
              >
                <div className="w-11 h-11 rounded-full bg-[#f5ebd4] border border-[#d8c18b] flex items-center justify-center text-[#8f6a1e] mb-3 shadow-xs">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-base font-bold text-[#16271b] mb-1">
                  {badge.title}
                </h4>
                <p className="text-[11px] text-[#4b594f] leading-relaxed">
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
