import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Phone, MessageCircle } from 'lucide-react';

export const AmenitiesView: React.FC = () => {
  const { amenities, contactInfo } = useApp();

  const categories = ['Building', 'Wellness', 'Services', 'In-Room'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="border-b border-[#17223b] pb-6 space-y-2">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#d4af37] font-semibold">
          Curated World-Class Living
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-100">
          Building Facilities & Amenities
        </h1>
        <p className="text-sm text-slate-300 font-light max-w-2xl leading-relaxed">
          From private helipad landings to round-the-clock VIP butler assistance, every amenity at Sky View Apartment is tailored to provide an effortless, ultra-luxury lifestyle.
        </p>
      </div>

      {/* Categorized Amenities */}
      <div className="space-y-10">
        {categories.map((category) => {
          const categoryItems = amenities.filter(a => a.category === category || (!a.category && category === 'Building'));
          if (categoryItems.length === 0) return null;

          return (
            <div key={category} className="space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#d4af37] border-b border-[#17223b] pb-2 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-[#d4af37]" />
                <span>{category} Facilities</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-6 bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-3 hover:border-[#d4af37]/50 transition-colors shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37]">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      {item.isFeatured && (
                        <span className="text-[10px] font-mono uppercase tracking-widest bg-amber-950 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                          Signature
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif font-bold text-slate-100 text-lg">{item.title}</h3>
                    <p className="text-xs text-slate-300 font-light leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* VIP Concierge Card */}
      <div className="p-8 bg-[#0d172e] border border-[#1e2d52] rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="space-y-2">
          <h3 className="text-xl font-serif font-bold text-slate-100">
            Have Special Requests or VIP Requirements?
          </h3>
          <p className="text-xs text-slate-300 font-light max-w-xl">
            Our 24/7 concierge desk handles custom bookings, private chef dining, aircraft ground transport, and security details.
          </p>
        </div>

        <div className="flex space-x-3 shrink-0">
          <a
            href={`tel:${contactInfo.phone1.replace(/[^0-9+]/g, '')}`}
            className="px-5 py-2.5 rounded-lg bg-[#d4af37] text-black text-xs font-bold uppercase tracking-wider hover:bg-amber-300 transition-colors flex items-center space-x-1.5"
          >
            <Phone className="w-4 h-4" />
            <span>Call Concierge</span>
          </a>
          <a
            href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-xs font-bold uppercase tracking-wider hover:bg-emerald-900 transition-colors flex items-center space-x-1.5"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp VIP</span>
          </a>
        </div>
      </div>
    </div>
  );
};
