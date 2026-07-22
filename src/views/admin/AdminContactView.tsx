import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PhoneCall, Save, Check } from 'lucide-react';

export const AdminContactView: React.FC = () => {
  const { contactInfo, updateContactInfo } = useApp();

  const [phone1, setPhone1] = useState(contactInfo.phone1);
  const [phone2, setPhone2] = useState(contactInfo.phone2);
  const [whatsappNumber, setWhatsappNumber] = useState(contactInfo.whatsappNumber);
  const [whatsappDefaultMessage, setWhatsappDefaultMessage] = useState(contactInfo.whatsappDefaultMessage);
  const [email, setEmail] = useState(contactInfo.email);
  const [address, setAddress] = useState(contactInfo.address);
  const [workingHours, setWorkingHours] = useState(contactInfo.workingHours);
  const [googleMapsEmbedUrl, setGoogleMapsEmbedUrl] = useState(contactInfo.googleMapsEmbedUrl);

  const [instagram, setInstagram] = useState(contactInfo.socials.instagram);
  const [facebook, setFacebook] = useState(contactInfo.socials.facebook);
  const [linkedin, setLinkedin] = useState(contactInfo.socials.linkedin);
  const [twitter, setTwitter] = useState(contactInfo.socials.twitter);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateContactInfo({
      phone1,
      phone2,
      whatsappNumber,
      whatsappDefaultMessage,
      email,
      address,
      workingHours,
      googleMapsEmbedUrl,
      socials: { instagram, facebook, linkedin, twitter }
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1e2d52] pb-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4af37]">
            Communication Configuration
          </span>
          <h1 className="text-2xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <PhoneCall className="w-6 h-6 text-[#d4af37]" />
            <span>Contact, WhatsApp & Location Settings</span>
          </h1>
        </div>

        {savedSuccess && (
          <span className="px-3 py-1.5 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-1">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Contact Info Updated!</span>
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="bg-[#0b1328] border border-[#1e2d52] rounded-2xl p-6 shadow-xl space-y-6 text-xs text-slate-200">
        {/* PHONE & WHATSAPP */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-[#d4af37] text-sm uppercase tracking-wider border-b border-[#17223b] pb-2">
            Direct Phone & WhatsApp Concierge
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Primary Phone Number</label>
              <input
                type="text"
                required
                value={phone1}
                onChange={(e) => setPhone1(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Secondary Phone Line</label>
              <input
                type="text"
                value={phone2}
                onChange={(e) => setPhone2(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">WhatsApp Number (International Format)</label>
              <input
                type="text"
                required
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="+13105550199"
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Concierge Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block uppercase tracking-wider text-slate-400 mb-1">WhatsApp Pre-filled Inquiry Message</label>
              <input
                type="text"
                value={whatsappDefaultMessage}
                onChange={(e) => setWhatsappDefaultMessage(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* LOCATION & MAPS */}
        <div className="space-y-4 pt-4 border-t border-[#17223b]">
          <h3 className="font-serif font-bold text-[#d4af37] text-sm uppercase tracking-wider border-b border-[#17223b] pb-2">
            Address & Location Map
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Physical Address</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Working / Reception Hours</label>
              <input
                type="text"
                required
                value={workingHours}
                onChange={(e) => setWorkingHours(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Google Maps Embed URL (Iframe Src)</label>
              <textarea
                rows={2}
                value={googleMapsEmbedUrl}
                onChange={(e) => setGoogleMapsEmbedUrl(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono text-xs"
              />
            </div>
          </div>
        </div>

        {/* SOCIAL MEDIA HANDLES */}
        <div className="space-y-4 pt-4 border-t border-[#17223b]">
          <h3 className="font-serif font-bold text-[#d4af37] text-sm uppercase tracking-wider border-b border-[#17223b] pb-2">
            Social Media Links
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Instagram URL</label>
              <input
                type="text"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Facebook URL</label>
              <input
                type="text"
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">LinkedIn URL</label>
              <input
                type="text"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Twitter / X URL</label>
              <input
                type="text"
                value={twitter}
                onChange={(e) => setTwitter(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="px-8 py-3 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c86b] text-[#070c1a] font-serif font-bold uppercase tracking-widest hover:brightness-110 flex items-center space-x-2 shadow-lg"
          >
            <Save className="w-4 h-4" />
            <span>Save Contact & Socials</span>
          </button>
        </div>
      </form>
    </div>
  );
};
