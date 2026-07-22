import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AmenityItem } from '../../types';
import { Sparkles, Plus, Edit2, Trash2, X } from 'lucide-react';

export const AdminAmenitiesView: React.FC = () => {
  const { amenities, addAmenity, updateAmenity, deleteAmenity } = useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<AmenityItem['category']>('Building');
  const [isFeatured, setIsFeatured] = useState(true);

  const handleOpenAdd = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setCategory('Building');
    setIsFeatured(true);
    setIsEditing(true);
  };

  const handleOpenEdit = (item: AmenityItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description);
    setCategory(item.category || 'Building');
    setIsFeatured(item.isFeatured);
    setIsEditing(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateAmenity(editingId, { title, description, category, isFeatured });
    } else {
      addAmenity({ title, description, category, isFeatured, iconName: 'Sparkles' });
    }
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1e2d52] pb-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4af37]">
            Feature Management
          </span>
          <h1 className="text-2xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-[#d4af37]" />
            <span>Amenities & Facilities</span>
          </h1>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c86b] text-[#070c1a] font-serif font-bold text-xs uppercase tracking-widest hover:brightness-110 flex items-center space-x-1.5 shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Add Amenity</span>
        </button>
      </div>

      {/* Editing Modal */}
      {isEditing && (
        <div className="p-6 bg-[#091124] border border-[#1e2d52] rounded-2xl shadow-2xl space-y-4 animate-fadeIn">
          <div className="flex justify-between items-center border-b border-[#17223b] pb-2">
            <h3 className="font-serif font-bold text-[#d4af37] text-sm uppercase">
              {editingId ? 'Edit Amenity' : 'Add New Amenity'}
            </h3>
            <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Amenity Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Rooftop Helipad Access"
                  className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as AmenityItem['category'])}
                  className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
                >
                  <option value="Building">Building</option>
                  <option value="Wellness">Wellness</option>
                  <option value="Services">Services</option>
                  <option value="In-Room">In-Room</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Description</label>
                <textarea
                  rows={2}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Featured Badge</label>
                <button
                  type="button"
                  onClick={() => setIsFeatured(!isFeatured)}
                  className={`w-full py-2.5 rounded-lg font-bold uppercase tracking-wider border transition-colors ${
                    isFeatured ? 'bg-amber-950 text-amber-300 border-amber-500/40' : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  {isFeatured ? 'Signature Facility' : 'Standard Facility'}
                </button>
              </div>
            </div>

            <div className="pt-2 flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-[#d4af37] text-black font-bold uppercase rounded"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Amenities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {amenities.map((item) => (
          <div key={item.id} className="p-5 bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-2 relative group hover:border-[#d4af37]/40 transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-[#d4af37] font-bold">
                {item.category || 'Facility'}
              </span>
              <div className="flex space-x-1">
                <button onClick={() => handleOpenEdit(item)} className="p-1 bg-[#17223b] text-slate-300 hover:text-[#d4af37] rounded">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => deleteAmenity(item.id)} className="p-1 bg-rose-950 text-rose-300 hover:bg-rose-900 rounded">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <h3 className="font-serif font-bold text-slate-100 text-base">{item.title}</h3>
            <p className="text-xs text-slate-400 font-light">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
