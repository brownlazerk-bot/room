import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FolderOpen, Upload, Trash2, Copy, Check } from 'lucide-react';

export const AdminMediaView: React.FC = () => {
  const { mediaLibrary, addMediaItem, deleteMediaItem } = useApp();

  const [newUrl, setNewUrl] = useState('');
  const [newName, setNewName] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl.trim()) return;

    addMediaItem({
      name: newName.trim() || `asset_${Date.now()}.jpg`,
      url: newUrl.trim(),
      size: '2.4 MB',
      category: 'General'
    });

    setNewUrl('');
    setNewName('');
  };

  const handleCopyLink = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="border-b border-[#1e2d52] pb-4">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4af37]">
          Centralized Asset Management
        </span>
        <h1 className="text-2xl font-serif font-bold text-slate-100 flex items-center space-x-2">
          <FolderOpen className="w-6 h-6 text-[#d4af37]" />
          <span>Media Storage Library</span>
        </h1>
      </div>

      {/* Upload Box */}
      <form onSubmit={handleAddMedia} className="bg-[#0b1328] border border-[#1e2d52] rounded-xl p-5 space-y-3 text-xs text-slate-200 shadow-lg">
        <h3 className="font-serif font-bold text-[#d4af37] text-sm uppercase tracking-wider">
          Upload / Register New Image Asset
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Asset Name</label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. penthouse_living_room.jpg"
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
            />
          </div>

          <div>
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Image URL</label>
            <input
              type="text"
              required
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="Paste Image URL..."
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
            />
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="px-6 py-2 bg-[#d4af37] text-black font-serif font-bold uppercase rounded-lg flex items-center space-x-1.5 hover:bg-amber-300"
          >
            <Upload className="w-4 h-4" />
            <span>Store Asset</span>
          </button>
        </div>
      </form>

      {/* Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {mediaLibrary.map((item) => (
          <div key={item.id} className="bg-[#0b1328] border border-[#1e2d52] rounded-xl p-3 space-y-2 group shadow-lg">
            <div className="h-32 rounded-lg overflow-hidden border border-[#17223b]">
              <img src={item.url} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            </div>

            <div className="space-y-1">
              <span className="font-mono text-[11px] font-bold text-slate-200 block truncate" title={item.name}>
                {item.name}
              </span>
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                <span>{item.category || 'Asset'}</span>
                <span>{item.size || '1.8 MB'}</span>
              </div>
            </div>

            <div className="flex space-x-1 pt-1 border-t border-[#17223b]">
              <button
                type="button"
                onClick={() => handleCopyLink(item.url, item.id)}
                className="flex-1 py-1 bg-[#17223b] hover:bg-[#223563] text-slate-200 rounded text-[10px] font-mono flex items-center justify-center space-x-1"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-[#d4af37]" />
                    <span>Copy URL</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => deleteMediaItem(item.id)}
                className="p-1 bg-rose-950 hover:bg-rose-900 text-rose-300 rounded"
                title="Delete Media"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
