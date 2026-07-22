import React from 'react';
import { Apartment } from '../../types';
import { useApp } from '../../context/AppContext';
import { Phone, MessageCircle, BedDouble, Bath, Maximize, Eye, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

interface ApartmentCardProps {
  apartment: Apartment;
}

export const ApartmentCard: React.FC<ApartmentCardProps> = ({ apartment }) => {
  const { setSelectedItem, openLightbox, contactInfo, trackItemView } = useApp();

  const handleOpenDetail = () => {
    trackItemView(apartment.id, 'apartment');
    setSelectedItem({ item: apartment, type: 'apartment' });
  };

  const getStatusBadge = (status: Apartment['status']) => {
    switch (status) {
      case 'Available':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 backdrop-blur-md">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Available
          </span>
        );
      case 'Reserved':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest bg-amber-950/80 text-amber-400 border border-amber-500/40 backdrop-blur-md">
            <Clock className="w-3 h-3 mr-1" />
            Reserved
          </span>
        );
      case 'Occupied':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest bg-rose-950/80 text-rose-400 border border-rose-500/40 backdrop-blur-md">
            <AlertCircle className="w-3 h-3 mr-1" />
            Occupied
          </span>
        );
      default:
        return null;
    }
  };

  const formattedWhatsAppMsg = encodeURIComponent(
    `Hello Sky View Concierge, I am interested in inquiring about "${apartment.title}" (${apartment.type}, $${apartment.price}/${apartment.period}). Is it available?`
  );

  return (
    <div className="bg-[#0b1328] border border-[#1e2d52] rounded-xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-[#d4af37]/40 transition-all duration-300 group flex flex-col h-full">
      {/* Image Preview Header */}
      <div className="relative h-64 overflow-hidden bg-[#070c1a]">
        <img
          src={apartment.primaryImage}
          alt={apartment.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1328] via-transparent to-black/40"></div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
          {getStatusBadge(apartment.status)}
          <span className="px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest bg-black/60 text-[#d4af37] border border-[#d4af37]/30 backdrop-blur-md">
            {apartment.type}
          </span>
        </div>

        {/* Price Tag & Gallery Button */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
          <div>
            <span className="text-2xl font-serif font-bold text-white drop-shadow-md">
              ${apartment.price.toLocaleString()}
            </span>
            <span className="text-xs text-slate-300 font-light ml-1">/{apartment.period}</span>
          </div>

          <button
            onClick={() => openLightbox(apartment.images.length > 0 ? apartment.images : [apartment.primaryImage])}
            className="px-2.5 py-1 rounded bg-black/70 hover:bg-[#d4af37] hover:text-[#070c1a] text-slate-200 text-xs font-medium transition-colors flex items-center space-x-1 backdrop-blur-sm border border-white/10"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Gallery ({apartment.images?.length || 1})</span>
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3
            onClick={handleOpenDetail}
            className="font-serif text-lg font-bold text-slate-100 hover:text-[#d4af37] cursor-pointer transition-colors line-clamp-1"
          >
            {apartment.title}
          </h3>

          <p className="text-xs text-slate-400 font-light mt-1.5 line-clamp-2 leading-relaxed">
            {apartment.description}
          </p>

          {/* Key Specs */}
          <div className="grid grid-cols-3 gap-2 my-3 py-2 border-y border-[#17223b] text-xs text-slate-300 text-center">
            <div className="flex flex-col items-center justify-center">
              <span className="flex items-center text-[#d4af37]">
                <BedDouble className="w-3.5 h-3.5 mr-1" />
                {apartment.bedrooms} Beds
              </span>
            </div>
            <div className="flex flex-col items-center justify-center border-x border-[#17223b]">
              <span className="flex items-center text-[#d4af37]">
                <Bath className="w-3.5 h-3.5 mr-1" />
                {apartment.bathrooms} Baths
              </span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="flex items-center text-[#d4af37]">
                <Maximize className="w-3.5 h-3.5 mr-1" />
                {apartment.sizeSqFt} sqft
              </span>
            </div>
          </div>

          {/* Amenities Pills */}
          <div className="flex flex-wrap gap-1.5">
            {apartment.amenities.slice(0, 4).map((a, idx) => (
              <span key={idx} className="text-[10px] bg-[#111d38] text-slate-300 px-2 py-0.5 rounded border border-[#1e2d52]">
                {a}
              </span>
            ))}
            {apartment.amenities.length > 4 && (
              <span className="text-[10px] text-[#d4af37] px-1 py-0.5 font-medium">
                +{apartment.amenities.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 border-t border-[#17223b] space-y-2">
          <button
            onClick={handleOpenDetail}
            className="w-full py-2 text-xs font-bold uppercase tracking-wider text-[#d4af37] bg-[#d4af37]/10 hover:bg-[#d4af37] hover:text-[#070c1a] border border-[#d4af37]/30 rounded transition-all"
          >
            View Apartment Details
          </button>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={`tel:${contactInfo.phone1.replace(/[^0-9+]/g, '')}`}
              className="py-2 px-2 text-center text-xs font-bold uppercase tracking-wider text-slate-200 bg-[#14203e] hover:bg-[#1a2c58] border border-[#223563] rounded flex items-center justify-center space-x-1 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Call</span>
            </a>
            <a
              href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=${formattedWhatsAppMsg}`}
              target="_blank"
              rel="noreferrer"
              className="py-2 px-2 text-center text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/30 rounded flex items-center justify-center space-x-1 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
