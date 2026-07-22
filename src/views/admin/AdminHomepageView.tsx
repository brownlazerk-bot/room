import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Home as HomeIcon, Save, Check } from 'lucide-react';

export const AdminHomepageView: React.FC = () => {
  const { heroContent, updateHeroContent } = useApp();

  const [heading, setHeading] = useState(heroContent.heading);
  const [subheading, setSubheading] = useState(heroContent.subheading);
  const [tagline, setTagline] = useState(heroContent.tagline);
  const [bgImageUrl, setBgImageUrl] = useState(heroContent.bgImageUrl);
  const [ctaButtonText, setCtaButtonText] = useState(heroContent.ctaButtonText);
  const [ctaButtonLink, setCtaButtonLink] = useState(heroContent.ctaButtonLink);

  const [welcomeTitle, setWelcomeTitle] = useState(heroContent.welcomeTitle);
  const [welcomeSubtitle, setWelcomeSubtitle] = useState(heroContent.welcomeSubtitle);
  const [welcomeDescription, setWelcomeDescription] = useState(heroContent.welcomeDescription);
  const [welcomeImage1, setWelcomeImage1] = useState(heroContent.welcomeImage1);
  const [welcomeImage2, setWelcomeImage2] = useState(heroContent.welcomeImage2);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateHeroContent({
      heading,
      subheading,
      tagline,
      bgImageUrl,
      ctaButtonText,
      ctaButtonLink,
      welcomeTitle,
      welcomeSubtitle,
      welcomeDescription,
      welcomeImage1,
      welcomeImage2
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
            Frontend Experience Customization
          </span>
          <h1 className="text-2xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <HomeIcon className="w-6 h-6 text-[#d4af37]" />
            <span>Homepage Content Management</span>
          </h1>
        </div>

        {savedSuccess && (
          <span className="px-3 py-1.5 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-1">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Homepage Saved!</span>
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="bg-[#0b1328] border border-[#1e2d52] rounded-2xl p-6 shadow-xl space-y-6 text-xs text-slate-200">
        {/* HERO SECTION SETTINGS */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-[#d4af37] text-sm uppercase tracking-wider border-b border-[#17223b] pb-2">
            Hero Section Banner
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Hero Eyebrow Subheading</label>
              <input
                type="text"
                value={subheading}
                onChange={(e) => setSubheading(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Hero Background Image URL</label>
              <input
                type="text"
                value={bgImageUrl}
                onChange={(e) => setBgImageUrl(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Hero Main Heading</label>
              <input
                type="text"
                required
                value={heading}
                onChange={(e) => setHeading(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-serif text-sm font-bold"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Hero Tagline / Paragraph</label>
              <textarea
                rows={2}
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">CTA Button Text</label>
              <input
                type="text"
                value={ctaButtonText}
                onChange={(e) => setCtaButtonText(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">CTA Button Target Section</label>
              <select
                value={ctaButtonLink}
                onChange={(e) => setCtaButtonLink(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              >
                <option value="apartments">Apartments Page</option>
                <option value="rooms">Rooms Page</option>
                <option value="pool">Swimming Pool</option>
              </select>
            </div>
          </div>
        </div>

        {/* WELCOME ARCHITECTURE SECTION */}
        <div className="space-y-4 pt-4 border-t border-[#17223b]">
          <h3 className="font-serif font-bold text-[#d4af37] text-sm uppercase tracking-wider border-b border-[#17223b] pb-2">
            Welcome & Story Section
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Welcome Section Title</label>
              <input
                type="text"
                value={welcomeTitle}
                onChange={(e) => setWelcomeTitle(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Welcome Subtitle / Quote</label>
              <input
                type="text"
                value={welcomeSubtitle}
                onChange={(e) => setWelcomeSubtitle(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Welcome Story Description</label>
              <textarea
                rows={3}
                value={welcomeDescription}
                onChange={(e) => setWelcomeDescription(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Collage Image 1 URL</label>
              <input
                type="text"
                value={welcomeImage1}
                onChange={(e) => setWelcomeImage1(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Collage Image 2 URL</label>
              <input
                type="text"
                value={welcomeImage2}
                onChange={(e) => setWelcomeImage2(e.target.value)}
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
            <span>Save Homepage Content</span>
          </button>
        </div>
      </form>
    </div>
  );
};
