import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { GalleryItem } from '../../types';
import { Plus, Trash2, ArrowUp, ArrowDown, Image as ImageIcon } from 'lucide-react';

export const AdminGalleryView: React.FC = () => {
  const { gallery, addGalleryItem, deleteGalleryItem, reorderGallery, addMediaItem } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryItem['category']>('Architecture');
  const [imageUrl, setImageUrl] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) return;

    addGalleryItem({
      title: title.trim(),
      category,
      imageUrl: imageUrl.trim()
    });

    addMediaItem({
      name: `gallery_${Date.now()}.jpg`,
      url: imageUrl.trim(),
      size: '2.8 MB',
      category: category
    });

    setTitle('');
    setImageUrl('');
  };

  const handleMove = (idx: number, dir: 'up' | 'down') => {
    const targetIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= gallery.length) return;

    const copy = [...gallery];
    const temp = copy[idx];
    copy[idx] = copy[targetIdx];
    copy[targetIdx] = temp;
    reorderGallery(copy);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="border-b border-[#1e2d52] pb-4">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4af37]">
          Media Asset Curation
        </span>
        <h1 className="text-2xl font-serif font-bold text-slate-100 flex items-center space-x-2">
          <ImageIcon className="w-6 h-6 text-[#d4af37]" />
          <span>Gallery Management & Reordering</span>
        </h1>
      </div>

      {/* Add Gallery Item Form */}
      <form onSubmit={handleAdd} className="bg-[#0b1328] border border-[#1e2d52] rounded-xl p-5 space-y-4 text-xs text-slate-200 shadow-lg">
        <h3 className="font-serif font-bold text-[#d4af37] uppercase tracking-wider text-sm">
          Upload / Add Gallery Image
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Image Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sunset Sky Deck View"
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GalleryItem['category'])}
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
            >
              <option value="Rooms">Rooms</option>
              <option value="Apartments">Apartments</option>
              <option value="Pool">Pool</option>
              <option value="Architecture">Architecture</option>
              <option value="Amenities">Amenities</option>
              <option value="Dining">Dining</option>
            </select>
          </div>

          <div>
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Image URL</label>
            <input
              type="text"
              required
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Paste URL..."
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
            />
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c86b] text-[#070c1a] font-serif font-bold uppercase tracking-wider hover:brightness-110 flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add to Gallery</span>
          </button>
        </div>
      </form>

      {/* Gallery Reorder Table */}
      <div className="bg-[#0b1328] border border-[#1e2d52] rounded-xl overflow-hidden shadow-xl">
        <div className="p-4 bg-[#070c1a] border-b border-[#1e2d52] flex justify-between items-center text-xs font-mono uppercase text-[#d4af37]">
          <span>Current Gallery Portfolio ({gallery.length} Images)</span>
          <span>Order Sequence</span>
        </div>

        <div className="divide-y divide-[#17223b]">
          {gallery.map((item, idx) => (
            <div key={item.id} className="p-4 flex items-center justify-between hover:bg-[#111c38]/40 transition-colors">
              <div className="flex items-center space-x-4">
                <span className="font-mono text-xs text-slate-500 w-6">#{idx + 1}</span>
                <img src={item.imageUrl} alt={item.title} className="w-16 h-12 object-cover rounded-md border border-[#1e2d52] shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-100 text-xs">{item.title}</h4>
                  <span className="text-[10px] font-mono text-[#d4af37] uppercase">{item.category}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleMove(idx, 'up')}
                  disabled={idx === 0}
                  className="p-1.5 bg-[#17223b] hover:bg-[#223563] text-slate-200 rounded disabled:opacity-30"
                  title="Move Up"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleMove(idx, 'down')}
                  disabled={idx === gallery.length - 1}
                  className="p-1.5 bg-[#17223b] hover:bg-[#223563] text-slate-200 rounded disabled:opacity-30"
                  title="Move Down"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteGalleryItem(item.id)}
                  className="p-1.5 bg-rose-950 text-rose-300 hover:bg-rose-900 rounded"
                  title="Delete Image"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
