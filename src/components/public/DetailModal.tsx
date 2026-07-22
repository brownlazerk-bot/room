import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Room, Apartment } from '../../types';
import {
  X,
  Phone,
  MessageCircle,
  Check,
  CheckCircle2,
  Clock,
  AlertCircle,
  Users,
  Maximize,
  BedDouble,
  Bath,
  Maximize2
} from 'lucide-react';

export const DetailModal: React.FC = () => {
  const { selectedItem, setSelectedItem, openLightbox, contactInfo } = useApp();
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  if (!selectedItem) return null;

  const { item, type } = selectedItem;
  const isRoom = type === 'room';
  const room = isRoom ? (item as Room) : null;
  const apartment = !isRoom ? (item as Apartment) : null;

  const images = item.images && item.images.length > 0 ? item.images : [item.primaryImage];

  const getStatusBadge = (status: 'Available' | 'Reserved' | 'Occupied') => {
    switch (status) {
      case 'Available':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded text-xs font-bold uppercase tracking-widest bg-emerald-950 text-emerald-400 border border-emerald-500/40">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
            Available Now
          </span>
        );
      case 'Reserved':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded text-xs font-bold uppercase tracking-widest bg-amber-950 text-amber-400 border border-amber-500/40">
            <Clock className="w-3.5 h-3.5 mr-1.5" />
            Currently Reserved
          </span>
        );
      case 'Occupied':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded text-xs font-bold uppercase tracking-widest bg-rose-950 text-rose-400 border border-rose-500/40">
            <AlertCircle className="w-3.5 h-3.5 mr-1.5" />
            Occupied
          </span>
        );
      default:
        return null;
    }
  };

  const formattedWhatsAppMsg = encodeURIComponent(
    `Hello Sky View Concierge, I am interested in ${type === 'room' ? 'Room' : 'Apartment'}: "${item.title}" ($${item.price}/${item.period}). Please provide availability & VIP booking details.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="bg-[#091124] border border-[#1e2d52] w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl relative my-8 max-h-[90vh] flex flex-col">
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between p-4 px-6 border-b border-[#17223b] bg-[#070c1a]">
          <div className="flex items-center space-x-3">
            <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">
              {type === 'room' ? 'Room Specification' : 'Residence Specification'}
            </span>
            <span className="text-slate-600">|</span>
            {getStatusBadge(item.status)}
          </div>

          <button
            onClick={() => setSelectedItem(null)}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1">
          {/* Main Gallery Display */}
          <div className="space-y-3">
            <div className="relative h-80 sm:h-96 rounded-xl overflow-hidden bg-black group">
              <img
                src={images[activeImgIndex]}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => openLightbox(images, activeImgIndex)}
                className="absolute top-4 right-4 p-2 bg-black/70 hover:bg-[#d4af37] text-white hover:text-black rounded-lg backdrop-blur-md transition-colors"
                title="Fullscreen Image Lightbox"
              >
                <Maximize2 className="w-5 h-5" />
              </button>
            </div>

            {/* Thumbnail Row */}
            {images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIndex(idx)}
                    className={`relative w-20 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                      activeImgIndex === idx ? 'border-[#d4af37] scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`thumb ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Price Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#17223b] pb-5 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#d4af37]">
                {item.type}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100 mt-1">
                {item.title}
              </h2>
            </div>

            <div className="text-left md:text-right">
              <span className="text-3xl font-serif font-bold text-[#d4af37]">
                ${item.price.toLocaleString()}
              </span>
              <span className="text-sm text-slate-400 font-light ml-1">/{item.period}</span>
            </div>
          </div>

          {/* Key Features Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#0d172e] p-4 rounded-xl border border-[#17223b]">
            {isRoom && room ? (
              <>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">Capacity</span>
                  <span className="flex items-center text-sm font-semibold text-slate-200 mt-0.5">
                    <Users className="w-4 h-4 text-[#d4af37] mr-1.5" />
                    {room.capacity} Guests
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">Area</span>
                  <span className="flex items-center text-sm font-semibold text-slate-200 mt-0.5">
                    <Maximize className="w-4 h-4 text-[#d4af37] mr-1.5" />
                    {room.sizeSqFt} sq. ft.
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">Room Type</span>
                  <span className="text-sm font-semibold text-slate-200 mt-0.5 block">{room.type}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">Status</span>
                  <span className="text-sm font-semibold text-emerald-400 mt-0.5 block">{room.status}</span>
                </div>
              </>
            ) : (
              apartment && (
                <>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400">Bedrooms</span>
                    <span className="flex items-center text-sm font-semibold text-slate-200 mt-0.5">
                      <BedDouble className="w-4 h-4 text-[#d4af37] mr-1.5" />
                      {apartment.bedrooms} Beds
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400">Bathrooms</span>
                    <span className="flex items-center text-sm font-semibold text-slate-200 mt-0.5">
                      <Bath className="w-4 h-4 text-[#d4af37] mr-1.5" />
                      {apartment.bathrooms} Baths
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400">Living Area</span>
                    <span className="flex items-center text-sm font-semibold text-slate-200 mt-0.5">
                      <Maximize className="w-4 h-4 text-[#d4af37] mr-1.5" />
                      {apartment.sizeSqFt} sq. ft.
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400">Type</span>
                    <span className="text-sm font-semibold text-slate-200 mt-0.5 block">{apartment.type}</span>
                  </div>
                </>
              )
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="font-serif text-sm uppercase tracking-widest text-[#d4af37] font-semibold">
              Residence Description
            </h3>
            <p className="text-sm text-slate-300 font-light leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Full Amenities Checklist */}
          <div className="space-y-3">
            <h3 className="font-serif text-sm uppercase tracking-widest text-[#d4af37] font-semibold">
              Included Luxury Amenities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {item.amenities.map((amenity, idx) => (
                <div key={idx} className="flex items-center space-x-2 bg-[#0c152a] p-2.5 rounded-lg border border-[#17223b]">
                  <Check className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span className="text-xs text-slate-200 font-light">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Call-To-Actions */}
        <div className="p-4 px-6 bg-[#070c1a] border-t border-[#17223b] grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={`tel:${contactInfo.phone1.replace(/[^0-9+]/g, '')}`}
            className="py-3 px-4 text-center text-xs font-bold uppercase tracking-wider text-[#070c1a] bg-gradient-to-r from-[#d4af37] to-[#e8c86b] hover:brightness-110 rounded-lg flex items-center justify-center space-x-2 transition-all shadow-md"
          >
            <Phone className="w-4 h-4" />
            <span>Direct Call Concierge ({contactInfo.phone1})</span>
          </a>

          <a
            href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=${formattedWhatsAppMsg}`}
            target="_blank"
            rel="noreferrer"
            className="py-3 px-4 text-center text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950 border border-emerald-500/40 hover:bg-emerald-900 rounded-lg flex items-center justify-center space-x-2 transition-all shadow-md"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Inquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
