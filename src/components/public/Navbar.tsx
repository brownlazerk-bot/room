import React, { useState, useEffect } from 'react';
import { useApp, PublicPage } from '../../context/AppContext';
import { Phone, MessageCircle, Menu, X, Compass } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activePage, setActivePage, contactInfo, siteSettings } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; page: PublicPage }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Rooms', page: 'rooms' },
    { label: 'Apartments', page: 'apartments' },
    { label: 'Swimming Pool', page: 'pool' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Amenities', page: 'amenities' },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' }
  ];

  const handleNavClick = (page: PublicPage) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      isScrolled ? 'bg-[#070c1a]/95 backdrop-blur-md shadow-2xl py-3 border-b border-[#1e293b]' : 'bg-[#070c1a] py-5 border-b border-[#17223b]'
    }`}>
      {/* Top micro contact bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2 hidden md:flex justify-between items-center text-xs text-slate-400 border-b border-[#17223b]/60 pb-2">
        <div className="flex items-center space-x-6 font-light tracking-wide">
          <span className="flex items-center space-x-1.5 text-amber-200/80">
            <Compass className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>{contactInfo.address}</span>
          </span>
          <span className="text-slate-500">|</span>
          <span>{contactInfo.workingHours}</span>
        </div>
        <div className="flex items-center space-x-4">
          <a
            href={`tel:${contactInfo.phone1.replace(/[^0-9+]/g, '')}`}
            className="flex items-center space-x-1.5 hover:text-[#d4af37] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>{contactInfo.phone1}</span>
          </a>
          <a
            href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>VIP WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-3 group text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] via-[#b38f28] to-[#806110] p-0.5 shadow-lg group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-[#070c1a] rounded-full flex items-center justify-center">
              <span className="font-serif text-[#d4af37] text-xl font-bold tracking-tighter">S</span>
            </div>
          </div>
          <div>
            <span className="block font-serif text-lg sm:text-xl font-bold tracking-wider text-slate-100 group-hover:text-[#d4af37] transition-colors">
              {siteSettings.siteName || 'SKY VIEW'}
            </span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#d4af37] font-sans font-medium">
              APARTMENT & RESIDENCES
            </span>
          </div>
        </button>

        {/* Desktop Nav Links - STRICTLY NO ADMIN, LOGIN, DASHBOARD, SETTINGS */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
          {navItems.map((item) => {
            const isActive = activePage === item.page;
            return (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`px-3 py-2 text-xs uppercase tracking-widest font-sans font-medium transition-all duration-200 rounded relative ${
                  isActive
                    ? 'text-[#d4af37] bg-[#d4af37]/10'
                    : 'text-slate-300 hover:text-[#d4af37] hover:bg-slate-800/40'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#d4af37] rounded-full"></span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center space-x-3">
          <a
            href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(contactInfo.whatsappDefaultMessage)}`}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 rounded hover:bg-emerald-900/60 transition-all flex items-center space-x-2 shadow-sm"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Inquire WhatsApp</span>
          </a>
          <a
            href={`tel:${contactInfo.phone1.replace(/[^0-9+]/g, '')}`}
            className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#070c1a] bg-gradient-to-r from-[#d4af37] to-[#e8c86b] rounded hover:brightness-110 transition-all flex items-center space-x-2 shadow-md hover:shadow-[#d4af37]/20"
          >
            <Phone className="w-4 h-4" />
            <span>Call Concierge</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center space-x-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-200 hover:text-[#d4af37] focus:outline-none rounded-lg bg-[#111d38]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070c1a] border-b border-[#1e293b] px-4 pt-4 pb-6 mt-2 space-y-2 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 pb-4 border-b border-[#1e293b]">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`text-left px-3 py-2.5 rounded text-xs uppercase tracking-wider font-medium ${
                  activePage === item.page
                    ? 'text-[#d4af37] bg-[#d4af37]/15 border-l-2 border-[#d4af37]'
                    : 'text-slate-300 hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 space-y-2">
            <a
              href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(contactInfo.whatsappDefaultMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 text-center text-xs uppercase tracking-wider font-bold text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 rounded flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact via WhatsApp</span>
            </a>
            <a
              href={`tel:${contactInfo.phone1.replace(/[^0-9+]/g, '')}`}
              className="w-full py-2.5 text-center text-xs uppercase tracking-wider font-bold text-[#070c1a] bg-gradient-to-r from-[#d4af37] to-[#e8c86b] rounded flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Concierge ({contactInfo.phone1})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
