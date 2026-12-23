import Link from 'next/link';
import { Sparkles, Truck, Award } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800 text-amber-50 text-xs py-2 px-4 border-b border-amber-600/30 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left">
        <div className="flex items-center gap-2 justify-center">
          <Award className="w-3.5 h-3.5 text-amber-200" />
          <span className="font-medium tracking-wide">
            <strong className="text-white font-semibold">Green Gold Organics:</strong> 100% Lab-Certified Pure Mysore Sandalwood (Chandan)
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-[11px] text-amber-100 justify-center">
          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-amber-200" />
            <span>Free Shipping on orders above ₹500</span>
          </div>
          <span className="hidden md:inline-block text-amber-400">|</span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-amber-200" />
            Use coupon <span className="text-white font-bold px-2 py-0.5 bg-black/20 border border-white/30 rounded backdrop-blur-sm tracking-wider">CHANDAN10</span> for 10% OFF
          </span>
        </div>
      </div>
    </div>
  );
}
