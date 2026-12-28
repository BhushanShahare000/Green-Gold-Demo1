import { Sparkles, Truck, Award } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-[#16271b] text-[#f3e5c3] text-xs py-2 px-4 border-b border-[#c89b3c]/25">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left">
        <div className="flex items-center gap-2 justify-center">
          <Award className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="font-medium tracking-wide">
            <strong className="text-white font-semibold">Green Gold Organics:</strong> 100% Lab-Certified Pure Mysore Sandalwood &amp; Herbal Botanicals
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-[11px] text-[#e8d9b5] justify-center">
          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Free Shipping on orders above ₹500</span>
          </div>
          <span className="hidden md:inline-block text-[#c89b3c]/50">|</span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#d4af37]" />
            Use code <span className="text-[#f8e4a8] font-bold px-2 py-0.5 bg-white/10 border border-[#c89b3c]/40 rounded tracking-wider">CHANDAN10</span> for 10% OFF
          </span>
        </div>
      </div>
    </div>
  );
}
