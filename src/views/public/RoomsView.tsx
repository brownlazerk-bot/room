import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { RoomCard } from '../../components/public/RoomCard';
import { Filter, RotateCcw } from 'lucide-react';

export const RoomsView: React.FC = () => {
  const { rooms } = useApp();

  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(1000);

  const roomTypes = useMemo(() => {
    const types = Array.from(new Set(rooms.map(r => r.type)));
    return ['All', ...types];
  }, [rooms]);

  const filteredRooms = useMemo(() => {
    return rooms.filter(r => {
      if (!r.isActive) return false;
      if (selectedType !== 'All' && r.type !== selectedType) return false;
      if (selectedStatus !== 'All' && r.status !== selectedStatus) return false;
      if (r.price > maxPrice) return false;
      return true;
    });
  }, [rooms, selectedType, selectedStatus, maxPrice]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-[#17223b] pb-6 space-y-2">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#d4af37] font-semibold">
          Luxury Accommodations
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-100">
          Executive Rooms & Suites
        </h1>
        <p className="text-sm text-slate-300 font-light max-w-2xl leading-relaxed">
          Select from our curated portfolio of high-altitude suites with soundproof glass walls, custom Italian marble, and bespoke 24/7 concierge support.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#0b1328] border border-[#1e2d52] rounded-xl p-4 sm:p-6 space-y-4 shadow-lg">
        <div className="flex items-center space-x-2 text-xs uppercase font-mono tracking-wider text-[#d4af37]">
          <Filter className="w-4 h-4" />
          <span>Filter Accommodations</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 items-end">
          {/* Type Filter */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">
              Suite Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full bg-[#070c1a] border border-[#223563] text-slate-200 text-xs rounded-lg p-2.5 focus:border-[#d4af37] focus:outline-none"
            >
              {roomTypes.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">
              Availability Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-[#070c1a] border border-[#223563] text-slate-200 text-xs rounded-lg p-2.5 focus:border-[#d4af37] focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Reserved">Reserved</option>
              <option value="Occupied">Occupied</option>
            </select>
          </div>

          {/* Max Price Range */}
          <div>
            <div className="flex justify-between text-[11px] uppercase tracking-wider text-slate-400 mb-1">
              <span>Max Price / Night</span>
              <span className="text-[#d4af37] font-mono font-bold">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="200"
              max="1500"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#d4af37] cursor-pointer"
            />
          </div>

          {/* Reset Filters */}
          <div className="flex items-center">
            <button
              onClick={() => {
                setSelectedType('All');
                setSelectedStatus('All');
                setMaxPrice(1000);
              }}
              className="w-full py-2.5 px-3 bg-[#17223b] hover:bg-[#202f52] text-slate-300 text-xs font-semibold uppercase tracking-wider rounded-lg flex items-center justify-center space-x-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Reset Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Rooms */}
      {filteredRooms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map(room => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-3">
          <p className="text-slate-300 font-serif text-lg">No rooms match your filter criteria.</p>
          <button
            onClick={() => {
              setSelectedType('All');
              setSelectedStatus('All');
              setMaxPrice(1000);
            }}
            className="text-xs font-bold uppercase tracking-wider text-[#d4af37] hover:underline"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};
