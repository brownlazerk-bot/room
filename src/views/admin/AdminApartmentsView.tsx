import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Apartment, AvailabilityStatus } from '../../types';
import { Plus, Edit2, Trash2, Eye, EyeOff, Upload, X, ArrowUp, ArrowDown } from 'lucide-react';

export const AdminApartmentsView: React.FC = () => {
  const { apartments, addApartment, updateApartment, deleteApartment, toggleApartmentActive, addMediaItem } = useApp();

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editingAptId, setEditingAptId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Penthouse Residence');
  const [price, setPrice] = useState<number>(4500);
  const [period, setPeriod] = useState<'night' | 'month'>('month');
  const [bedrooms, setBedrooms] = useState<number>(3);
  const [bathrooms, setBathrooms] = useState<number>(3);
  const [sizeSqFt, setSizeSqFt] = useState<number>(2500);
  const [description, setDescription] = useState('');
  const [amenitiesStr, setAmenitiesStr] = useState('Private Elevator Entry, Rooftop Terrace, Gourmet Kitchen, Smart Automation');
  const [primaryImage, setPrimaryImage] = useState('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80');
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
  ]);
  const [status, setStatus] = useState<AvailabilityStatus>('Available');
  const [isActive, setIsActive] = useState<boolean>(true);
  const [newImgInput, setNewImgInput] = useState('');

  const handleOpenAdd = () => {
    setEditingAptId(null);
    setTitle('');
    setType('Penthouse Residence');
    setPrice(4500);
    setPeriod('month');
    setBedrooms(3);
    setBathrooms(3);
    setSizeSqFt(2500);
    setDescription('');
    setAmenitiesStr('Private Elevator Entry, Wrap-Around Balcony, Sub-Zero Appliances, 24/7 Concierge');
    setPrimaryImage('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80');
    setImages(['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80']);
    setStatus('Available');
    setIsActive(true);
    setIsEditing(true);
  };

  const handleOpenEdit = (apt: Apartment) => {
    setEditingAptId(apt.id);
    setTitle(apt.title);
    setType(apt.type);
    setPrice(apt.price);
    setPeriod(apt.period);
    setBedrooms(apt.bedrooms);
    setBathrooms(apt.bathrooms);
    setSizeSqFt(apt.sizeSqFt);
    setDescription(apt.description);
    setAmenitiesStr(apt.amenities.join(', '));
    setPrimaryImage(apt.primaryImage);
    setImages(apt.images && apt.images.length > 0 ? apt.images : [apt.primaryImage]);
    setStatus(apt.status);
    setIsActive(apt.isActive);
    setIsEditing(true);
  };

  const handleAddImage = () => {
    if (!newImgInput.trim()) return;
    setImages(prev => [...prev, newImgInput.trim()]);
    if (!primaryImage) setPrimaryImage(newImgInput.trim());
    addMediaItem({ name: `apt_${Date.now()}.jpg`, url: newImgInput.trim(), size: '2.1 MB', category: 'Apartments' });
    setNewImgInput('');
  };

  const handleRemoveImage = (idx: number) => {
    setImages(prev => prev.filter((_, i) => i !== idx));
  };

  const handleMoveImage = (idx: number, dir: 'up' | 'down') => {
    const newIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (newIdx < 0 || newIdx >= images.length) return;
    const copy = [...images];
    const temp = copy[idx];
    copy[idx] = copy[newIdx];
    copy[newIdx] = temp;
    setImages(copy);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amenitiesList = amenitiesStr.split(',').map(s => s.trim()).filter(Boolean);

    const aptPayload = {
      title,
      type,
      price,
      period,
      bedrooms,
      bathrooms,
      sizeSqFt,
      description,
      amenities: amenitiesList,
      primaryImage: primaryImage || images[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      images: images.length > 0 ? images : [primaryImage],
      status,
      isActive
    };

    if (editingAptId) {
      updateApartment(editingAptId, aptPayload);
    } else {
      addApartment(aptPayload);
    }
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#1e2d52] pb-4 gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4af37]">
            Penthouse Management
          </span>
          <h1 className="text-2xl font-serif font-bold text-slate-100">
            Apartments & Long-Term Suites
          </h1>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c86b] text-[#070c1a] font-serif font-bold text-xs uppercase tracking-widest hover:brightness-110 flex items-center justify-center space-x-2 shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Apartment</span>
        </button>
      </div>

      {/* Editing Form Modal */}
      {isEditing && (
        <div className="p-6 bg-[#091124] border border-[#1e2d52] rounded-2xl shadow-2xl space-y-6 animate-fadeIn">
          <div className="flex justify-between items-center border-b border-[#17223b] pb-3">
            <h2 className="text-lg font-serif font-bold text-[#d4af37]">
              {editingAptId ? 'Edit Apartment Specifications' : 'Add New Penthouse Residence'}
            </h2>
            <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Apartment Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. The Sky View Penthouse Residence"
                  className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Residence Type</label>
                <input
                  type="text"
                  required
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  placeholder="Penthouse Residence / 2-Bedroom Suite"
                  className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Price ($)</label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Pricing Period</label>
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value as 'night' | 'month')}
                  className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
                >
                  <option value="month">Per Month</option>
                  <option value="night">Per Night</option>
                </select>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Bedrooms</label>
                <input
                  type="number"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(Number(e.target.value))}
                  className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Bathrooms</label>
                <input
                  type="number"
                  step="0.5"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(Number(e.target.value))}
                  className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Size (sq. ft.)</label>
                <input
                  type="number"
                  value={sizeSqFt}
                  onChange={(e) => setSizeSqFt(Number(e.target.value))}
                  className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Availability Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as AvailabilityStatus)}
                  className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-bold"
                >
                  <option value="Available">Available</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Occupied">Occupied</option>
                </select>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Visibility</label>
                <button
                  type="button"
                  onClick={() => setIsActive(!isActive)}
                  className={`w-full py-2.5 rounded-lg font-bold uppercase tracking-wider border transition-colors ${
                    isActive ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40' : 'bg-rose-950 text-rose-300 border-rose-500/40'
                  }`}
                >
                  {isActive ? 'Active on Website' : 'Hidden / Inactive'}
                </button>
              </div>
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Full residence overview, layout features, kitchen appliances, balcony features..."
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-slate-400 mb-1">
                Amenities (Comma Separated)
              </label>
              <input
                type="text"
                value={amenitiesStr}
                onChange={(e) => setAmenitiesStr(e.target.value)}
                className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            {/* Images Upload & Reorder */}
            <div className="space-y-3 pt-2 border-t border-[#17223b]">
              <label className="block uppercase tracking-wider text-[#d4af37] font-bold">
                Multiple Image Uploads & Order
              </label>

              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newImgInput}
                  onChange={(e) => setNewImgInput(e.target.value)}
                  placeholder="Paste Image URL or Unsplash Link..."
                  className="flex-1 bg-[#050814] border border-[#223563] rounded-lg p-2 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={handleAddImage}
                  className="px-4 py-2 bg-[#d4af37] text-black font-bold rounded-lg flex items-center space-x-1"
                >
                  <Upload className="w-4 h-4" />
                  <span>Add Image</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <div key={idx} className="relative bg-[#050814] border border-[#223563] p-2 rounded-lg space-y-2 group">
                    <img src={img} alt={`thumb ${idx}`} className="w-full h-24 object-cover rounded" />
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-mono text-slate-400">#{idx + 1}</span>
                      <div className="flex space-x-1">
                        <button
                          type="button"
                          onClick={() => handleMoveImage(idx, 'up')}
                          disabled={idx === 0}
                          className="p-1 bg-slate-800 rounded hover:text-[#d4af37] disabled:opacity-30"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveImage(idx, 'down')}
                          disabled={idx === images.length - 1}
                          className="p-1 bg-slate-800 rounded hover:text-[#d4af37] disabled:opacity-30"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="p-1 bg-rose-950 text-rose-300 rounded hover:bg-rose-900"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-5 py-2.5 rounded-lg bg-[#111c38] text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c86b] text-[#070c1a] font-serif font-bold uppercase tracking-widest"
              >
                Save Apartment
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Apartments Table */}
      <div className="bg-[#0b1328] border border-[#1e2d52] rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-[#070c1a] text-slate-400 font-mono uppercase tracking-wider border-b border-[#1e2d52]">
              <tr>
                <th className="p-4">Apartment</th>
                <th className="p-4">Type</th>
                <th className="p-4">Price</th>
                <th className="p-4">Specs</th>
                <th className="p-4">Status</th>
                <th className="p-4">Active</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#17223b]">
              {apartments.map((apt) => (
                <tr key={apt.id} className="hover:bg-[#111c38]/50 transition-colors">
                  <td className="p-4 flex items-center space-x-3">
                    <img src={apt.primaryImage} alt={apt.title} className="w-12 h-10 object-cover rounded-md shrink-0" />
                    <div>
                      <span className="font-bold text-slate-100 block">{apt.title}</span>
                      <span className="text-[10px] text-slate-400">{apt.sizeSqFt} sqft</span>
                    </div>
                  </td>
                  <td className="p-4 font-mono text-[#d4af37]">{apt.type}</td>
                  <td className="p-4 font-bold text-slate-200">${apt.price}/{apt.period}</td>
                  <td className="p-4">{apt.bedrooms} Beds | {apt.bathrooms} Baths</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      apt.status === 'Available' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' :
                      apt.status === 'Reserved' ? 'bg-amber-950 text-amber-400 border border-amber-500/30' :
                      'bg-rose-950 text-rose-400 border border-rose-500/30'
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleApartmentActive(apt.id)}
                      className={`p-1.5 rounded transition-colors ${
                        apt.isActive ? 'text-emerald-400 hover:bg-emerald-950' : 'text-slate-500 hover:bg-slate-800'
                      }`}
                      title="Toggle Active Status"
                    >
                      {apt.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(apt)}
                      className="p-1.5 bg-[#17223b] text-slate-300 hover:text-[#d4af37] rounded"
                      title="Edit Apartment"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteApartment(apt.id)}
                      className="p-1.5 bg-rose-950 text-rose-300 hover:bg-rose-900 rounded"
                      title="Delete Apartment"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
