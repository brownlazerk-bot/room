import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, Save, Check } from 'lucide-react';

export const AdminSettingsView: React.FC = () => {
  const { siteSettings, updateSiteSettings } = useApp();

  const [siteName, setSiteName] = useState(siteSettings.siteName);
  const [logoUrl, setLogoUrl] = useState(siteSettings.logoUrl);
  const [faviconUrl, setFaviconUrl] = useState(siteSettings.faviconUrl);
  const [primaryColor, setPrimaryColor] = useState(siteSettings.primaryColor);
  const [accentColor, setAccentColor] = useState(siteSettings.accentColor);
  const [metaTitle, setMetaTitle] = useState(siteSettings.seo.metaTitle);
  const [metaDescription, setMetaDescription] = useState(siteSettings.seo.metaDescription);
  const [metaKeywords, setMetaKeywords] = useState(siteSettings.seo.metaKeywords);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      siteName,
      logoUrl,
      faviconUrl,
      primaryColor,
      accentColor,
      seo: {
        metaTitle,
        metaDescription,
        metaKeywords
      }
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
            Core Branding & Search Engine Optimization
          </span>
          <h1 className="text-2xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <Settings className="w-6 h-6 text-[#d4af37]" />
            <span>Website Settings & SEO Metadata</span>
          </h1>
        </div>

        {savedSuccess && (
          <span className="px-3 py-1.5 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-1">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Settings Saved!</span>
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="bg-[#0b1328] border border-[#1e2d52] rounded-2xl p-6 shadow-xl space-y-6 text-xs text-slate-200">
        {/* BRANDING */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-[#d4af37] text-sm uppercase tracking-wider border-b border-[#17223b] pb-2">
            Brand Identity & Visual Theme
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Official Website Name</label>
              <input
                type="text"
                required
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-bold"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Logo Image URL</label>
              <input
                type="text"
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                placeholder="Optional logo image link..."
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Favicon URL</label>
              <input
                type="text"
                value={faviconUrl}
                onChange={(e) => setFaviconUrl(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Accent Gold Color Code</label>
              <div className="flex space-x-2">
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="w-10 h-10 rounded cursor-pointer bg-transparent border-0"
                />
                <input
                  type="text"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="flex-1 bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SEO META TAGS */}
        <div className="space-y-4 pt-4 border-t border-[#17223b]">
          <h3 className="font-serif font-bold text-[#d4af37] text-sm uppercase tracking-wider border-b border-[#17223b] pb-2">
            Search Engine Optimization (SEO)
          </h3>

          <div className="space-y-3">
            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Meta Title</label>
              <input
                type="text"
                required
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-serif font-bold text-xs"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Meta Description</label>
              <textarea
                rows={3}
                required
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Keywords Tagging</label>
              <input
                type="text"
                value={metaKeywords}
                onChange={(e) => setMetaKeywords(e.target.value)}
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
            <span>Save Settings & SEO</span>
          </button>
        </div>
      </form>
    </div>
  );
};
