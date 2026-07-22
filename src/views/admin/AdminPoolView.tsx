import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Waves, Save, Plus, Trash2, Check } from 'lucide-react';

export const AdminPoolView: React.FC = () => {
  const { poolInfo, updatePoolInfo, addMediaItem } = useApp();

  const [title, setTitle] = useState(poolInfo.title);
  const [subtitle, setSubtitle] = useState(poolInfo.subtitle);
  const [description, setDescription] = useState(poolInfo.description);
  const [operatingHours, setOperatingHours] = useState(poolInfo.operatingHours);
  const [depth, setDepth] = useState(poolInfo.depth);
  const [temperature, setTemperature] = useState(poolInfo.temperature);
  const [heroImage, setHeroImage] = useState(poolInfo.heroImage);
  const [featuresStr, setFeaturesStr] = useState(poolInfo.features.join(', '));
  const [rulesStr, setRulesStr] = useState(poolInfo.rules.join('\n'));
  const [galleryImages, setGalleryImages] = useState<string[]>(poolInfo.galleryImages || []);
  const [newGalleryInput, setNewGalleryInput] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleAddPoolImage = () => {
    if (!newGalleryInput.trim()) return;
    setGalleryImages(prev => [...prev, newGalleryInput.trim()]);
    addMediaItem({ name: `pool_${Date.now()}.jpg`, url: newGalleryInput.trim(), size: '3.2 MB', category: 'Pool' });
    setNewGalleryInput('');
  };

  const handleRemovePoolImage = (idx: number) => {
    setGalleryImages(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updatePoolInfo({
      title,
      subtitle,
      description,
      operatingHours,
      depth,
      temperature,
      heroImage,
      features: featuresStr.split(',').map(s => s.trim()).filter(Boolean),
      rules: rulesStr.split('\n').map(s => s.trim()).filter(Boolean),
      galleryImages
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
            Rooftop Sanctuary Editor
          </span>
          <h1 className="text-2xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <Waves className="w-6 h-6 text-[#d4af37]" />
            <span>Swimming Pool Management</span>
          </h1>
        </div>

        {savedSuccess && (
          <span className="px-3 py-1.5 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-1">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Pool Info Saved!</span>
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="bg-[#0b1328] border border-[#1e2d52] rounded-2xl p-6 shadow-xl space-y-6 text-xs text-slate-200">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Pool Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Subtitle / Tagline</label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Operating Hours</label>
            <input
              type="text"
              value={operatingHours}
              onChange={(e) => setOperatingHours(e.target.value)}
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Pool Depth Range</label>
            <input
              type="text"
              value={depth}
              onChange={(e) => setDepth(e.target.value)}
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Water Temperature</label>
            <input
              type="text"
              value={temperature}
              onChange={(e) => setTemperature(e.target.value)}
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Hero Image URL</label>
            <input
              type="text"
              value={heroImage}
              onChange={(e) => setHeroImage(e.target.value)}
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block uppercase tracking-wider text-slate-400 mb-1">Pool Overview Description</label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
          />
        </div>

        <div>
          <label className="block uppercase tracking-wider text-slate-400 mb-1">Included Pool Features (Comma Separated)</label>
          <input
            type="text"
            value={featuresStr}
            onChange={(e) => setFeaturesStr(e.target.value)}
            className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
          />
        </div>

        <div>
          <label className="block uppercase tracking-wider text-slate-400 mb-1">Pool Rules & Guidelines (One per line)</label>
          <textarea
            rows={4}
            value={rulesStr}
            onChange={(e) => setRulesStr(e.target.value)}
            className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono text-xs"
          />
        </div>

        {/* Pool Photo Gallery Management */}
        <div className="space-y-3 pt-4 border-t border-[#17223b]">
          <label className="block uppercase tracking-wider text-[#d4af37] font-bold">
            Pool Gallery Photos
          </label>

          <div className="flex space-x-2">
            <input
              type="text"
              value={newGalleryInput}
              onChange={(e) => setNewGalleryInput(e.target.value)}
              placeholder="Paste Pool Image URL..."
              className="flex-1 bg-[#050814] border border-[#223563] rounded-lg p-2 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
            />
            <button
              type="button"
              onClick={handleAddPoolImage}
              className="px-4 py-2 bg-[#d4af37] text-black font-bold rounded-lg flex items-center space-x-1"
            >
              <Plus className="w-4 h-4" />
              <span>Add Photo</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="relative bg-[#050814] border border-[#223563] p-1.5 rounded-lg space-y-1 group">
                <img src={img} alt={`pool photo ${idx}`} className="w-full h-24 object-cover rounded" />
                <button
                  type="button"
                  onClick={() => handleRemovePoolImage(idx)}
                  className="w-full py-1 bg-rose-950 text-rose-300 rounded hover:bg-rose-900 flex items-center justify-center space-x-1 text-[10px]"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Remove</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="px-8 py-3 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c86b] text-[#070c1a] font-serif font-bold uppercase tracking-widest hover:brightness-110 flex items-center space-x-2 shadow-lg"
          >
            <Save className="w-4 h-4" />
            <span>Save Swimming Pool Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
};
