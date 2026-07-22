import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Eye } from 'lucide-react';

export const GalleryView: React.FC = () => {
  const { gallery, openLightbox } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Rooms', 'Apartments', 'Pool', 'Architecture', 'Amenities', 'Dining'];

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return gallery;
    return gallery.filter(item => item.category === selectedCategory);
  }, [gallery, selectedCategory]);

  const allImages = useMemo(() => filteredItems.map(i => i.imageUrl), [filteredItems]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-[#17223b] pb-6 space-y-2">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#d4af37] font-semibold">
          Visual Showcase
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-100">
          Sky View Photo Gallery
        </h1>
        <p className="text-sm text-slate-300 font-light max-w-2xl leading-relaxed">
          Take a visual journey through our high-altitude penthouses, architectural details, rooftop infinity pool, and bespoke luxury amenities.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-[#d4af37] text-[#070c1a] font-bold shadow-md'
                : 'bg-[#0b1328] text-slate-300 hover:bg-[#152347] border border-[#1e2d52]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(allImages, idx)}
              className="relative h-64 rounded-xl overflow-hidden border border-[#1e2d52] cursor-pointer group bg-[#070c1a]"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
                <div className="flex justify-end">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-black/60 text-[#d4af37] border border-[#d4af37]/30 backdrop-blur-md">
                    {item.category}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-sm font-bold text-white group-hover:text-[#d4af37] transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-[10px] text-slate-300 flex items-center space-x-1">
                    <Eye className="w-3 h-3 text-[#d4af37]" />
                    <span>Click to view full image</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-[#0b1328] border border-[#1e2d52] rounded-xl text-slate-400">
          No gallery images available for category "{selectedCategory}".
        </div>
      )}
    </div>
  );
};
