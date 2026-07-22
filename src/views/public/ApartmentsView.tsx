import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { ApartmentCard } from '../../components/public/ApartmentCard';
import { Filter, RotateCcw } from 'lucide-react';

export const ApartmentsView: React.FC = () => {
  const { apartments } = useApp();

  const [selectedBeds, setSelectedBeds] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(6000);

  const filteredApartments = useMemo(() => {
    return apartments.filter(a => {
      if (!a.isActive) return false;
      if (selectedBeds !== 'All' && a.bedrooms !== Number(selectedBeds)) return false;
      if (selectedStatus !== 'All' && a.status !== selectedStatus) return false;
      if (a.price > maxPrice) return false;
      return true;
    });
  }, [apartments, selectedBeds, selectedStatus, maxPrice]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-[#17223b] pb-6 space-y-2">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#d4af37] font-semibold">
          Residences & Penthouses
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-100">
          Penthouse Apartments & Residences
        </h1>
        <p className="text-sm text-slate-300 font-light max-w-2xl leading-relaxed">
          Designed for long-stay living and high-net-worth individuals. Multi-bedroom layouts, wraparound glass terraces, sub-zero gourmet kitchens, and private elevator entry.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#0b1328] border border-[#1e2d52] rounded-xl p-4 sm:p-6 space-y-4 shadow-lg">
        <div className="flex items-center space-x-2 text-xs uppercase font-mono tracking-wider text-[#d4af37]">
          <Filter className="w-4 h-4" />
          <span>Filter Penthouse Residences</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 items-end">
          {/* Bedrooms Filter */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">
              Bedrooms
            </label>
            <select
              value={selectedBeds}
              onChange={(e) => setSelectedBeds(e.target.value)}
              className="w-full bg-[#070c1a] border border-[#223563] text-slate-200 text-xs rounded-lg p-2.5 focus:border-[#d4af37] focus:outline-none"
            >
              <option value="All">All Bedroom Layouts</option>
              <option value="1">1 Bedroom Loft</option>
              <option value="2">2 Bedroom Suite</option>
              <option value="3">3+ Bedroom Penthouse</option>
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
              <span>Max Price / Month</span>
              <span className="text-[#d4af37] font-mono font-bold">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="1500"
              max="10000"
              step="250"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#d4af37] cursor-pointer"
            />
          </div>

          {/* Reset Filters */}
          <div className="flex items-center">
            <button
              onClick={() => {
                setSelectedBeds('All');
                setSelectedStatus('All');
                setMaxPrice(6000);
              }}
              className="w-full py-2.5 px-3 bg-[#17223b] hover:bg-[#202f52] text-slate-300 text-xs font-semibold uppercase tracking-wider rounded-lg flex items-center justify-center space-x-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Reset Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Apartments */}
      {filteredApartments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApartments.map(apt => (
            <ApartmentCard key={apt.id} apartment={apt} />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-[#0b1328] border border-[#1e2d52] rounded-xl space-y-3">
          <p className="text-slate-300 font-serif text-lg">No apartments match your filter criteria.</p>
          <button
            onClick={() => {
              setSelectedBeds('All');
              setSelectedStatus('All');
              setMaxPrice(6000);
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
