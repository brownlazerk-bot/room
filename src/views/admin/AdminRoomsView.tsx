import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Room, AvailabilityStatus } from '../../types';
import { Plus, Edit2, Trash2, CheckCircle2, Clock, AlertCircle, Eye, EyeOff, Upload, X, ArrowUp, ArrowDown } from 'lucide-react';

export const AdminRoomsView: React.FC = () => {
  const { rooms, addRoom, updateRoom, deleteRoom, toggleRoomActive, addMediaItem } = useApp();

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editingRoomId, setEditingRoomId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Executive Suite');
  const [price, setPrice] = useState<number>(350);
  const [period, setPeriod] = useState<'night' | 'month'>('night');
  const [capacity, setCapacity] = useState<number>(2);
  const [sizeSqFt, setSizeSqFt] = useState<number>(500);
  const [description, setDescription] = useState('');
  const [amenitiesStr, setAmenitiesStr] = useState('Panoramic View, King Bed, Marble Bath, High-Speed Wi-Fi');
  const [primaryImage, setPrimaryImage] = useState('https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80');
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80'
  ]);
  const [status, setStatus] = useState<AvailabilityStatus>('Available');
  const [isActive, setIsActive] = useState<boolean>(true);
  const [newImgInput, setNewImgInput] = useState('');

  const handleOpenAdd = () => {
    setEditingRoomId(null);
    setTitle('');
    setType('Executive Suite');
    setPrice(350);
    setPeriod('night');
    setCapacity(2);
    setSizeSqFt(500);
    setDescription('');
    setAmenitiesStr('Panoramic Skyline View, King Bed, Marble Bath, High-Speed Wi-Fi');
    setPrimaryImage('https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80');
    setImages(['https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80']);
    setStatus('Available');
    setIsActive(true);
    setIsEditing(true);
  };

  const handleOpenEdit = (room: Room) => {
    setEditingRoomId(room.id);
    setTitle(room.title);
    setType(room.type);
    setPrice(room.price);
    setPeriod(room.period);
    setCapacity(room.capacity);
    setSizeSqFt(room.sizeSqFt);
    setDescription(room.description);
    setAmenitiesStr(room.amenities.join(', '));
    setPrimaryImage(room.primaryImage);
    setImages(room.images && room.images.length > 0 ? room.images : [room.primaryImage]);
    setStatus(room.status);
    setIsActive(room.isActive);
    setIsEditing(true);
  };

  const handleAddImage = () => {
    if (!newImgInput.trim()) return;
    setImages(prev => [...prev, newImgInput.trim()]);
    if (!primaryImage) setPrimaryImage(newImgInput.trim());
    addMediaItem({ name: `room_${Date.now()}.jpg`, url: newImgInput.trim(), size: '1.5 MB', category: 'Rooms' });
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

    const roomPayload = {
      title,
      type,
      price,
      period,
      capacity,
      sizeSqFt,
      description,
      amenities: amenitiesList,
      primaryImage: primaryImage || images[0] || 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
      images: images.length > 0 ? images : [primaryImage],
      status,
      isActive
    };

    if (editingRoomId) {
      updateRoom(editingRoomId, roomPayload);
    } else {
      addRoom(roomPayload);
    }
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#1e2d52] pb-4 gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4af37]">
            Accommodation Management
          </span>
          <h1 className="text-2xl font-serif font-bold text-slate-100">
            Rooms & Executive Suites
          </h1>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c86b] text-[#070c1a] font-serif font-bold text-xs uppercase tracking-widest hover:brightness-110 flex items-center justify-center space-x-2 shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Room</span>
        </button>
      </div>

      {/* Editing Form Modal */}
      {isEditing && (
        <div className="p-6 bg-[#091124] border border-[#1e2d52] rounded-2xl shadow-2xl space-y-6 animate-fadeIn">
          <div className="flex justify-between items-center border-b border-[#17223b] pb-3">
            <h2 className="text-lg font-serif font-bold text-[#d4af37]">
              {editingRoomId ? 'Edit Room Details' : 'Add New Executive Room'}
            </h2>
            <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Room Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Sky Executive Suite"
                  className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Suite Type</label>
                <input
                  type="text"
                  required
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  placeholder="Executive Suite / Presidential Room"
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
                  <option value="night">Per Night</option>
                  <option value="month">Per Month</option>
                </select>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-slate-400 mb-1">Max Capacity (Guests)</label>
                <input
                  type="number"
                  value={capacity}
                  onChange={(e) => setCapacity(Number(e.target.value))}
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
              <label className="block uppercase tracking-wider text-slate-400 mb-1">Room Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detailed room features, view description, bedding details..."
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

            {/* Multiple Images Upload & Drag/Drop Reordering Section */}
            <div className="space-y-3 pt-2 border-t border-[#17223b]">
              <label className="block uppercase tracking-wider text-[#d4af37] font-bold">
                Image Gallery & Reorder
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

              {/* Thumbnail Reorder Strip */}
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
                Save Room
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Rooms Table */}
      <div className="bg-[#0b1328] border border-[#1e2d52] rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-[#070c1a] text-slate-400 font-mono uppercase tracking-wider border-b border-[#1e2d52]">
              <tr>
                <th className="p-4">Room</th>
                <th className="p-4">Type</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4">Active</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#17223b]">
              {rooms.map((room) => (
                <tr key={room.id} className="hover:bg-[#111c38]/50 transition-colors">
                  <td className="p-4 flex items-center space-x-3">
                    <img src={room.primaryImage} alt={room.title} className="w-12 h-10 object-cover rounded-md shrink-0" />
                    <div>
                      <span className="font-bold text-slate-100 block">{room.title}</span>
                      <span className="text-[10px] text-slate-400">{room.capacity} Guests | {room.sizeSqFt} sqft</span>
                    </div>
                  </td>
                  <td className="p-4 font-mono text-[#d4af37]">{room.type}</td>
                  <td className="p-4 font-bold text-slate-200">${room.price}/{room.period}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      room.status === 'Available' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' :
                      room.status === 'Reserved' ? 'bg-amber-950 text-amber-400 border border-amber-500/30' :
                      'bg-rose-950 text-rose-400 border border-rose-500/30'
                    }`}>
                      {room.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleRoomActive(room.id)}
                      className={`p-1.5 rounded transition-colors ${
                        room.isActive ? 'text-emerald-400 hover:bg-emerald-950' : 'text-slate-500 hover:bg-slate-800'
                      }`}
                      title="Toggle Active Status"
                    >
                      {room.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(room)}
                      className="p-1.5 bg-[#17223b] text-slate-300 hover:text-[#d4af37] rounded"
                      title="Edit Room"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteRoom(room.id)}
                      className="p-1.5 bg-rose-950 text-rose-300 hover:bg-rose-900 rounded"
                      title="Delete Room"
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
