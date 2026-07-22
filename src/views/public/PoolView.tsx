import React from 'react';
import { useApp } from '../../context/AppContext';
import { Waves, Clock, Thermometer, Maximize, ShieldCheck, Eye, Phone, MessageCircle } from 'lucide-react';

export const PoolView: React.FC = () => {
  const { poolInfo, openLightbox, contactInfo } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Hero Header */}
      <div className="relative rounded-2xl overflow-hidden border border-[#1e2d52] min-h-[400px] flex items-end p-8 bg-[#070c1a]">
        <img
          src={poolInfo.heroImage}
          alt={poolInfo.title}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070c1a] via-[#070c1a]/60 to-transparent"></div>

        <div className="relative z-10 space-y-3 max-w-3xl">
          <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono uppercase tracking-widest backdrop-blur-md">
            <Waves className="w-3.5 h-3.5" />
            <span>40th Floor Infinity Pool</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-100">
            {poolInfo.title}
          </h1>
          <p className="text-[#d4af37] font-serif text-lg italic">
            "{poolInfo.subtitle}"
          </p>
        </div>
      </div>

      {/* Specifications Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#0b1328] border border-[#1e2d52] rounded-xl p-6 shadow-xl">
        <div className="flex items-center space-x-3 p-2">
          <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37]">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-400">Operating Hours</span>
            <span className="text-sm font-bold text-slate-200">{poolInfo.operatingHours}</span>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-2 border-t sm:border-t-0 sm:border-l border-[#17223b]">
          <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37]">
            <Maximize className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-400">Pool Depth</span>
            <span className="text-sm font-bold text-slate-200">{poolInfo.depth}</span>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-2 border-t sm:border-t-0 sm:border-l border-[#17223b]">
          <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37]">
            <Thermometer className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-400">Water Temperature</span>
            <span className="text-sm font-bold text-slate-200">{poolInfo.temperature}</span>
          </div>
        </div>
      </div>

      {/* Description & Features */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-6 bg-[#0b1328] border border-[#1e2d52] rounded-xl p-6">
          <h2 className="text-xl font-serif font-bold text-[#d4af37]">
            Rooftop Oasis Experience
          </h2>
          <p className="text-sm text-slate-300 font-light leading-relaxed">
            {poolInfo.description}
          </p>

          <div className="pt-4 border-t border-[#17223b]">
            <h3 className="text-xs uppercase font-mono tracking-widest text-slate-400 mb-3">
              Included Pooldeck Services
            </h3>
            <ul className="space-y-2">
              {poolInfo.features.map((feature, idx) => (
                <li key={idx} className="flex items-center space-x-2 text-xs text-slate-200 font-light">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"></span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pool Rules & Guidelines */}
        <div className="space-y-6 bg-[#0b1328] border border-[#1e2d52] rounded-xl p-6">
          <div className="flex items-center space-x-2 text-[#d4af37]">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="text-xl font-serif font-bold text-slate-100">
              Guest Guidelines & Safety Protocol
            </h2>
          </div>

          <ul className="space-y-3">
            {poolInfo.rules.map((rule, idx) => (
              <li key={idx} className="p-3 bg-[#070c1a] border border-[#17223b] rounded-lg text-xs text-slate-300 font-light flex items-start space-x-2">
                <span className="text-[#d4af37] font-mono font-bold shrink-0">{idx + 1}.</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>

          <div className="p-4 bg-[#0d172e] border border-cyan-500/20 rounded-lg text-xs text-slate-300 font-light space-y-2">
            <span className="text-cyan-400 font-bold uppercase tracking-wider block">Cabana Reservations</span>
            <p>Private VIP sunbed cabanas and poolside champagne service can be reserved via the concierge line.</p>
            <div className="pt-2 flex space-x-2">
              <a
                href={`tel:${contactInfo.phone1.replace(/[^0-9+]/g, '')}`}
                className="px-3 py-1.5 bg-[#d4af37] text-black text-[11px] font-bold rounded hover:bg-amber-300 transition-colors flex items-center space-x-1"
              >
                <Phone className="w-3 h-3" />
                <span>Call Concierge</span>
              </a>
              <a
                href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold rounded hover:bg-emerald-900 transition-colors flex items-center space-x-1"
              >
                <MessageCircle className="w-3 h-3 text-emerald-400" />
                <span>WhatsApp Cabana</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Pool Photo Gallery */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#17223b] pb-4">
          <h2 className="text-xl font-serif font-bold text-slate-100">
            Poolside Photography
          </h2>
          <span className="text-xs text-slate-400 font-mono">
            Click any image to enlarge
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {poolInfo.galleryImages.map((img, idx) => (
            <div
              key={idx}
              onClick={() => openLightbox(poolInfo.galleryImages, idx)}
              className="relative h-52 rounded-xl overflow-hidden border border-[#1e2d52] cursor-pointer group bg-[#070c1a]"
            >
              <img
                src={img}
                alt={`Pool Photo ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="px-3 py-1.5 rounded-full bg-[#d4af37] text-[#070c1a] text-xs font-bold uppercase tracking-wider flex items-center space-x-1">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Enlarge</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
