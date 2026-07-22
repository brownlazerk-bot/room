import React from 'react';
import { useApp, PublicPage } from '../../context/AppContext';
import { Phone, MessageCircle, Mail, MapPin, Instagram, Facebook, Linkedin, Twitter, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActivePage, contactInfo, siteSettings } = useApp();

  const handleNav = (page: PublicPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050814] text-slate-300 border-t border-[#17223b] pt-16 pb-8 relative overflow-hidden">
      {/* Background Gold Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-1 bg-[#d4af37]/40 blur-sm rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#17223b]">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] via-[#b38f28] to-[#806110] p-0.5 shadow-lg">
                <div className="w-full h-full bg-[#070c1a] rounded-full flex items-center justify-center">
                  <span className="font-serif text-[#d4af37] text-xl font-bold">S</span>
                </div>
              </div>
              <div>
                <span className="block font-serif text-xl font-bold tracking-wider text-slate-100">
                  {siteSettings.siteName || 'SKY VIEW'}
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#d4af37] font-medium">
                  APARTMENT & RESIDENCES
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              {siteSettings.metaDescription || 'Elevated luxury residences, executive suites, and rooftop infinity pool sanctuary with breathtaking skyline vistas and 24/7 dedicated concierge service.'}
            </p>
            <div className="pt-2 flex items-center space-x-3">
              <a
                href={contactInfo.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-[#111d38] flex items-center justify-center text-slate-300 hover:text-[#d4af37] hover:bg-[#1a2c54] transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={contactInfo.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-[#111d38] flex items-center justify-center text-slate-300 hover:text-[#d4af37] hover:bg-[#1a2c54] transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={contactInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-[#111d38] flex items-center justify-center text-slate-300 hover:text-[#d4af37] hover:bg-[#1a2c54] transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={contactInfo.socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-[#111d38] flex items-center justify-center text-slate-300 hover:text-[#d4af37] hover:bg-[#1a2c54] transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links - ABSOLUTELY NO ADMIN OR LOGIN */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-widest text-[#d4af37] mb-4 font-semibold">
              Explore Sky View
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400 font-light">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-[#d4af37] transition-colors">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('rooms')} className="hover:text-[#d4af37] transition-colors">
                  Executive Rooms & Suites
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('apartments')} className="hover:text-[#d4af37] transition-colors">
                  Penthouse Apartments
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('pool')} className="hover:text-[#d4af37] transition-colors">
                  Rooftop Infinity Pool
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('gallery')} className="hover:text-[#d4af37] transition-colors">
                  Photo Gallery
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('amenities')} className="hover:text-[#d4af37] transition-colors">
                  Building Amenities
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-[#d4af37] transition-colors">
                  About Our Architecture
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-[#d4af37] transition-colors">
                  Contact & Location
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-widest text-[#d4af37] mb-4 font-semibold">
              Concierge Contact
            </h3>
            <ul className="space-y-3 text-xs text-slate-300 font-light">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>{contactInfo.address}</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                <a href={`tel:${contactInfo.phone1.replace(/[^0-9+]/g, '')}`} className="hover:text-[#d4af37]">
                  {contactInfo.phone1}
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-300 text-emerald-400"
                >
                  WhatsApp: {contactInfo.whatsappNumber}
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-[#d4af37]">
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Luxury Guarantee */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-widest text-[#d4af37] mb-4 font-semibold">
              Residence Hours
            </h3>
            <div className="space-y-3 text-xs text-slate-300 font-light">
              <div className="flex items-center space-x-2 text-slate-400">
                <Clock className="w-4 h-4 text-[#d4af37]" />
                <span>{contactInfo.workingHours}</span>
              </div>
              <div className="p-3 bg-[#0d162d] border border-[#1e293b] rounded space-y-1">
                <span className="block text-[11px] font-semibold text-[#d4af37] uppercase tracking-wide">
                  Direct Inquiries Only
                </span>
                <p className="text-[11px] text-slate-400 leading-snug">
                  To maintain absolute privacy and bespoke service, our residences are offered directly via VIP phone line and WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-light space-y-3 sm:space-y-0">
          <p>© {new Date().getFullYear()} {siteSettings.siteName || 'Sky View Apartment'}. All rights reserved.</p>
          <div className="flex space-x-6 text-[11px]">
            <span>Privacy Policy</span>
            <span>Terms of Residence</span>
            <span>Guest Protocol</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
