import React from 'react';
import { useApp } from '../../context/AppContext';
import { Shield, Award, Compass, HeartHandshake } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { siteSettings } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#d4af37] font-semibold">
          Architectural Mastery
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-100">
          About {siteSettings.siteName || 'Sky View Apartment'}
        </h1>
        <p className="text-sm text-slate-300 font-light leading-relaxed">
          Crafted to redefine high-altitude luxury, Sky View Apartment combines cutting-edge modern engineering with timeless bespoke elegance.
        </p>
      </div>

      {/* Main Narrative & Image */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <h2 className="text-2xl font-serif font-bold text-[#d4af37]">
            The Vision Behind Sky View
          </h2>
          <p className="text-sm text-slate-300 font-light leading-relaxed">
            Soaring 40 storeys above the metropolitan landscape, Sky View Apartment was conceived as a private sanctuary for leaders, artists, executives, and discerning global travelers. Designed by world-renowned structural architects, every angle of the tower maximizes natural light and provides unobstructed, 360-degree panoramic skylines.
          </p>
          <p className="text-sm text-slate-300 font-light leading-relaxed">
            From acoustic floor insulation to triple-glazed thermal glass, our suites guarantee total peace and tranquility above the city pulse.
          </p>
        </div>

        <div className="h-96 rounded-2xl overflow-hidden border border-[#1e2d52] shadow-2xl relative">
          <img
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
            alt="Sky View Architecture"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Core Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-3">
          <Shield className="w-8 h-8 text-[#d4af37]" />
          <h3 className="font-serif font-bold text-slate-100 text-base">Unmatched Security</h3>
          <p className="text-xs text-slate-400 font-light leading-relaxed">
            Biometric access elevators, guarded private entrances, and round-the-clock perimeter surveillance.
          </p>
        </div>

        <div className="p-6 bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-3">
          <Award className="w-8 h-8 text-[#d4af37]" />
          <h3 className="font-serif font-bold text-slate-100 text-base">International Awards</h3>
          <p className="text-xs text-slate-400 font-light leading-relaxed">
            Recognized by Global High-Rise Architecture Forum for eco-luxury design and structural innovation.
          </p>
        </div>

        <div className="p-6 bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-3">
          <Compass className="w-8 h-8 text-[#d4af37]" />
          <h3 className="font-serif font-bold text-slate-100 text-base">Prime Location</h3>
          <p className="text-xs text-slate-400 font-light leading-relaxed">
            Situated moments away from top financial districts, high-end shopping avenues, and Michelin dining.
          </p>
        </div>

        <div className="p-6 bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-3">
          <HeartHandshake className="w-8 h-8 text-[#d4af37]" />
          <h3 className="font-serif font-bold text-slate-100 text-base">Bespoke Hospitality</h3>
          <p className="text-xs text-slate-400 font-light leading-relaxed">
            A dedicated concierge team trained to anticipate every guest need, from charter flights to private chefs.
          </p>
        </div>
      </div>
    </div>
  );
};
