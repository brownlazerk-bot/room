import React from 'react';
import { useApp } from '../../context/AppContext';
import { RoomCard } from '../../components/public/RoomCard';
import { ApartmentCard } from '../../components/public/ApartmentCard';
import { Phone, MessageCircle, ArrowRight, Waves, ShieldCheck, Sparkles, Award } from 'lucide-react';

export const HomeView: React.FC = () => {
  const {
    heroContent,
    rooms,
    apartments,
    poolInfo,
    amenities,
    contactInfo,
    setActivePage
  } = useApp();

  const activeRooms = rooms.filter(r => r.isActive).slice(0, 3);
  const activeApartments = apartments.filter(a => a.isActive).slice(0, 3);
  const featuredAmenities = amenities.slice(0, 6);

  return (
    <div className="space-y-20 pb-16">
      {/* HERO BANNER */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#050814]">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroContent.bgImageUrl}
            alt="Sky View Luxury Architecture"
            className="w-full h-full object-cover opacity-40 scale-105 animate-pulse duration-[10000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/70 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#050814] via-transparent to-[#050814]"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 pt-12">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-mono uppercase tracking-[0.2em] backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{heroContent.subheading || 'Ultra Luxury Residences'}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-slate-100 tracking-tight leading-tight text-balance">
            {heroContent.heading}
          </h1>

          <p className="max-w-2xl mx-auto text-slate-300 font-light text-sm sm:text-lg leading-relaxed">
            {heroContent.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                if (heroContent.ctaButtonLink === 'rooms') setActivePage('rooms');
                else setActivePage('apartments');
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-lg bg-gradient-to-r from-[#d4af37] via-[#e5c363] to-[#b38f28] text-[#070c1a] font-serif font-bold text-sm uppercase tracking-widest hover:brightness-110 shadow-xl transition-all flex items-center justify-center space-x-2 group"
            >
              <span>{heroContent.ctaButtonText || 'Explore Residences'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(contactInfo.whatsappDefaultMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-lg bg-[#0d172e] border border-emerald-500/40 text-emerald-300 hover:bg-emerald-950/60 font-serif font-semibold text-sm uppercase tracking-widest transition-all flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>VIP WhatsApp Inquiry</span>
            </a>
          </div>

          {/* Hero Quick Metrics */}
          <div className="pt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto border-t border-slate-800/80 text-left">
            <div>
              <span className="block text-2xl font-serif font-bold text-[#d4af37]">40</span>
              <span className="text-[11px] text-slate-400 uppercase tracking-wider">Storeys Above Skyline</span>
            </div>
            <div>
              <span className="block text-2xl font-serif font-bold text-[#d4af37]">100%</span>
              <span className="text-[11px] text-slate-400 uppercase tracking-wider">Unobstructed Views</span>
            </div>
            <div>
              <span className="block text-2xl font-serif font-bold text-[#d4af37]">24/7</span>
              <span className="text-[11px] text-slate-400 uppercase tracking-wider">Dedicated VIP Butler</span>
            </div>
            <div>
              <span className="block text-2xl font-serif font-bold text-[#d4af37]">Heated</span>
              <span className="text-[11px] text-slate-400 uppercase tracking-wider">Rooftop Infinity Pool</span>
            </div>
          </div>
        </div>
      </section>

      {/* WELCOME ARCHITECTURE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37] font-semibold">
              Architectural Sanctuary
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-100 leading-snug">
              {heroContent.welcomeTitle}
            </h2>
            <p className="text-[#d4af37] font-serif text-lg italic">
              "{heroContent.welcomeSubtitle}"
            </p>
            <p className="text-sm text-slate-300 font-light leading-relaxed">
              {heroContent.welcomeDescription}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#0d172e] border border-[#1e2d52] rounded-xl flex items-start space-x-3">
                <ShieldCheck className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Private & Secure</h4>
                  <p className="text-[11px] text-slate-400 mt-1">Biometric card access and 24/7 guarded security.</p>
                </div>
              </div>
              <div className="p-4 bg-[#0d172e] border border-[#1e2d52] rounded-xl flex items-start space-x-3">
                <Award className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Bespoke Living</h4>
                  <p className="text-[11px] text-slate-400 mt-1">Custom Italian marble, smart home, and sub-zero appliances.</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setActivePage('about')}
                className="text-xs uppercase font-bold tracking-widest text-[#d4af37] hover:underline inline-flex items-center space-x-2"
              >
                <span>Read Full Architectural Story</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Double Stacked Image Collage */}
          <div className="grid grid-cols-2 gap-4 relative">
            <div className="space-y-4">
              <div className="h-64 rounded-2xl overflow-hidden border border-[#1e2d52] shadow-2xl">
                <img
                  src={heroContent.welcomeImage1}
                  alt="Welcome Interior 1"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-64 rounded-2xl overflow-hidden border border-[#1e2d52] shadow-2xl">
                <img
                  src={heroContent.welcomeImage2}
                  alt="Welcome Interior 2"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED ROOMS & SUITES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#17223b] pb-4 gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              Nightly & Short Stays
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100 mt-1">
              Executive Rooms & Suites
            </h2>
          </div>
          <button
            onClick={() => setActivePage('rooms')}
            className="text-xs font-bold uppercase tracking-wider text-[#d4af37] hover:text-amber-200 inline-flex items-center space-x-1"
          >
            <span>View All Rooms</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeRooms.map(room => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </section>

      {/* FEATURED APARTMENTS & PENTHOUSES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#17223b] pb-4 gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              Long-Term Luxury Living
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100 mt-1">
              Penthouse Residences & Apartments
            </h2>
          </div>
          <button
            onClick={() => setActivePage('apartments')}
            className="text-xs font-bold uppercase tracking-wider text-[#d4af37] hover:text-amber-200 inline-flex items-center space-x-1"
          >
            <span>View All Apartments</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeApartments.map(apt => (
            <ApartmentCard key={apt.id} apartment={apt} />
          ))}
        </div>
      </section>

      {/* SWIMMING POOL TEASER */}
      <section className="relative py-20 bg-[#070c1a] border-y border-[#17223b] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={poolInfo.heroImage}
            alt="Infinity Pool"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070c1a] via-[#070c1a]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono uppercase tracking-widest">
              <Waves className="w-3.5 h-3.5" />
              <span>Rooftop Sanctuary</span>
            </span>

            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-slate-100 leading-tight">
              {poolInfo.title}
            </h2>

            <p className="text-sm text-slate-300 font-light leading-relaxed">
              {poolInfo.description}
            </p>

            <div className="grid grid-cols-2 gap-4 text-xs text-slate-300 font-mono">
              <div className="p-3 bg-slate-900/80 border border-slate-800 rounded">
                <span className="text-[#d4af37] block font-bold">HOURS</span>
                <span>{poolInfo.operatingHours}</span>
              </div>
              <div className="p-3 bg-slate-900/80 border border-slate-800 rounded">
                <span className="text-[#d4af37] block font-bold">DEPTH & TEMP</span>
                <span>{poolInfo.depth} | {poolInfo.temperature}</span>
              </div>
            </div>

            <button
              onClick={() => setActivePage('pool')}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c86b] text-[#070c1a] font-serif font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all inline-flex items-center space-x-2"
            >
              <span>Explore Pool Details & Rules</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* AMENITIES HIGHLIGHT GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4af37]">
            Curated World-Class Facilities
          </span>
          <h2 className="text-3xl font-serif font-bold text-slate-100">
            Exclusive Resident Amenities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredAmenities.map((amenity) => (
            <div key={amenity.id} className="p-6 bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-3 hover:border-[#d4af37]/40 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-slate-200 text-base">{amenity.title}</h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed">{amenity.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => setActivePage('amenities')}
            className="text-xs font-bold uppercase tracking-wider text-[#d4af37] hover:underline"
          >
            View All Amenities & Services →
          </button>
        </div>
      </section>

      {/* DIRECT CONCIERGE BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#0d172e] via-[#111d38] to-[#0d172e] border border-[#d4af37]/30 rounded-2xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-100">
              Direct VIP Concierge Inquiries
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              We operate exclusively through direct phone and verified WhatsApp communications to maintain guest privacy and provide tailor-made hospitality.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={`tel:${contactInfo.phone1.replace(/[^0-9+]/g, '')}`}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#d4af37] text-[#070c1a] font-serif font-bold text-xs uppercase tracking-widest hover:bg-amber-300 transition-all flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Concierge: {contactInfo.phone1}</span>
            </a>

            <a
              href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(contactInfo.whatsappDefaultMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-900 font-serif font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Open WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
