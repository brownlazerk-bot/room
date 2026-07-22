import React from 'react';
import { useApp } from '../../context/AppContext';
import { Phone, MessageCircle, Mail, MapPin, Clock, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

export const ContactView: React.FC = () => {
  const { contactInfo } = useApp();

  const formattedWhatsAppMsg = encodeURIComponent(contactInfo.whatsappDefaultMessage);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="border-b border-[#17223b] pb-6 space-y-2">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#d4af37] font-semibold">
          24/7 Dedicated Concierge
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-100">
          Contact & Location Details
        </h1>
        <p className="text-sm text-slate-300 font-light max-w-2xl leading-relaxed">
          For inquiries, availability, and private viewings, please connect directly with our concierge team via telephone or instant WhatsApp.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info Cards */}
        <div className="space-y-6 lg:col-span-1">
          {/* Direct Phone Lines */}
          <div className="p-6 bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-3 shadow-lg">
            <div className="flex items-center space-x-3 text-[#d4af37]">
              <Phone className="w-5 h-5" />
              <h3 className="font-serif font-bold text-slate-100 text-lg">VIP Phone Lines</h3>
            </div>
            <div className="space-y-2 pt-1 text-xs text-slate-200">
              <a
                href={`tel:${contactInfo.phone1.replace(/[^0-9+]/g, '')}`}
                className="block p-3 bg-[#070c1a] border border-[#17223b] rounded hover:border-[#d4af37] transition-colors font-mono"
              >
                Primary: <span className="font-bold text-[#d4af37]">{contactInfo.phone1}</span>
              </a>
              {contactInfo.phone2 && (
                <a
                  href={`tel:${contactInfo.phone2.replace(/[^0-9+]/g, '')}`}
                  className="block p-3 bg-[#070c1a] border border-[#17223b] rounded hover:border-[#d4af37] transition-colors font-mono"
                >
                  Secondary: <span className="font-bold text-[#d4af37]">{contactInfo.phone2}</span>
                </a>
              )}
            </div>
          </div>

          {/* WhatsApp Direct */}
          <div className="p-6 bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-3 shadow-lg">
            <div className="flex items-center space-x-3 text-emerald-400">
              <MessageCircle className="w-5 h-5" />
              <h3 className="font-serif font-bold text-slate-100 text-lg">Instant WhatsApp</h3>
            </div>
            <p className="text-xs text-slate-400 font-light">
              Connect directly with our head concierge for fast availability quotes and image requests.
            </p>
            <a
              href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=${formattedWhatsAppMsg}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 px-4 bg-emerald-950 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-900 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Start WhatsApp Inquiry</span>
            </a>
          </div>

          {/* Email & Hours */}
          <div className="p-6 bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-4 shadow-lg text-xs text-slate-300">
            <div className="flex items-start space-x-3">
              <Mail className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-slate-400">Email Inquiries</span>
                <a href={`mailto:${contactInfo.email}`} className="font-semibold hover:text-[#d4af37]">
                  {contactInfo.email}
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-3 pt-2 border-t border-[#17223b]">
              <Clock className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-slate-400">Reception Hours</span>
                <span className="font-semibold text-slate-200">{contactInfo.workingHours}</span>
              </div>
            </div>

            <div className="flex items-start space-x-3 pt-2 border-t border-[#17223b]">
              <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-slate-400">Residence Address</span>
                <span className="font-semibold text-slate-200">{contactInfo.address}</span>
              </div>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="p-6 bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#d4af37] font-semibold">
              Official Social Channels
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <a href={contactInfo.socials.instagram} target="_blank" rel="noreferrer" className="p-2.5 bg-[#070c1a] border border-[#17223b] rounded hover:border-[#d4af37] flex items-center space-x-2 text-slate-300">
                <Instagram className="w-4 h-4 text-[#d4af37]" />
                <span>Instagram</span>
              </a>
              <a href={contactInfo.socials.facebook} target="_blank" rel="noreferrer" className="p-2.5 bg-[#070c1a] border border-[#17223b] rounded hover:border-[#d4af37] flex items-center space-x-2 text-slate-300">
                <Facebook className="w-4 h-4 text-[#d4af37]" />
                <span>Facebook</span>
              </a>
              <a href={contactInfo.socials.linkedin} target="_blank" rel="noreferrer" className="p-2.5 bg-[#070c1a] border border-[#17223b] rounded hover:border-[#d4af37] flex items-center space-x-2 text-slate-300">
                <Linkedin className="w-4 h-4 text-[#d4af37]" />
                <span>LinkedIn</span>
              </a>
              <a href={contactInfo.socials.twitter} target="_blank" rel="noreferrer" className="p-2.5 bg-[#070c1a] border border-[#17223b] rounded hover:border-[#d4af37] flex items-center space-x-2 text-slate-300">
                <Twitter className="w-4 h-4 text-[#d4af37]" />
                <span>Twitter / X</span>
              </a>
            </div>
          </div>
        </div>

        {/* Google Maps Frame */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#0b1328] border border-[#1e2d52] rounded-2xl overflow-hidden p-2 h-[550px] shadow-2xl relative">
            <iframe
              title="Sky View Apartment Location Map"
              src={contactInfo.googleMapsEmbedUrl}
              className="w-full h-full rounded-xl border-none filter brightness-90 contrast-110 grayscale-[30%]"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};
