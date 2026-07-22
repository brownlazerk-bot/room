import React from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Eye, BedDouble, Building, ArrowUpRight, TrendingUp } from 'lucide-react';

export const AdminDashboardView: React.FC = () => {
  const { analytics, rooms, apartments } = useApp();

  const totalRoomViews = rooms.reduce((acc, r) => acc + (r.viewsCount || 0), 0);
  const totalApartmentViews = apartments.reduce((acc, a) => acc + (a.viewsCount || 0), 0);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Title */}
      <div className="border-b border-[#1e2d52] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4af37]">
            Real-Time Telemetry
          </span>
          <h1 className="text-2xl font-serif font-bold text-slate-100">
            Analytics & Property Overview
          </h1>
        </div>

        <div className="flex items-center space-x-2 text-xs text-emerald-400 font-mono bg-emerald-950/60 border border-emerald-500/30 px-3 py-1.5 rounded-lg">
          <TrendingUp className="w-4 h-4" />
          <span>System Status: 100% Operational</span>
        </div>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#0b1328] border border-[#1e2d52] rounded-xl p-5 space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-mono uppercase tracking-wider">Total Visitors</span>
            <Users className="w-4 h-4 text-[#d4af37]" />
          </div>
          <span className="text-3xl font-serif font-bold text-slate-100 block">
            {analytics.totalVisitors.toLocaleString()}
          </span>
          <span className="text-[10px] text-emerald-400 flex items-center font-mono">
            <ArrowUpRight className="w-3 h-3 mr-0.5" /> +12.4% this week
          </span>
        </div>

        <div className="bg-[#0b1328] border border-[#1e2d52] rounded-xl p-5 space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-mono uppercase tracking-wider">Room Views</span>
            <BedDouble className="w-4 h-4 text-[#d4af37]" />
          </div>
          <span className="text-3xl font-serif font-bold text-slate-100 block">
            {totalRoomViews.toLocaleString()}
          </span>
          <span className="text-[10px] text-slate-400 font-mono">
            Across {rooms.length} active suites
          </span>
        </div>

        <div className="bg-[#0b1328] border border-[#1e2d52] rounded-xl p-5 space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-mono uppercase tracking-wider">Apartment Views</span>
            <Building className="w-4 h-4 text-[#d4af37]" />
          </div>
          <span className="text-3xl font-serif font-bold text-slate-100 block">
            {totalApartmentViews.toLocaleString()}
          </span>
          <span className="text-[10px] text-slate-400 font-mono">
            Across {apartments.length} penthouse units
          </span>
        </div>

        <div className="bg-[#0b1328] border border-[#1e2d52] rounded-xl p-5 space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-mono uppercase tracking-wider">Popular Page</span>
            <Eye className="w-4 h-4 text-[#d4af37]" />
          </div>
          <span className="text-3xl font-serif font-bold text-[#d4af37] block">
            {analytics.pageViews[0]?.page || 'Home'}
          </span>
          <span className="text-[10px] text-slate-400 font-mono">
            {analytics.pageViews[0]?.views.toLocaleString()} impressions
          </span>
        </div>
      </div>

      {/* Popular Pages & Daily Visitors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Page Views Distribution */}
        <div className="bg-[#0b1328] border border-[#1e2d52] rounded-xl p-6 space-y-4 shadow-lg">
          <h3 className="font-serif text-lg font-bold text-slate-100 border-b border-[#17223b] pb-2">
            Popular Page Impressions
          </h3>
          <div className="space-y-3">
            {analytics.pageViews.map((item, idx) => {
              const maxViews = Math.max(...analytics.pageViews.map(p => p.views));
              const pct = Math.round((item.views / (maxViews || 1)) * 100);
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-300 font-mono">
                    <span>{item.page}</span>
                    <span className="text-[#d4af37] font-bold">{item.views.toLocaleString()} views</span>
                  </div>
                  <div className="w-full bg-[#050814] h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-[#d4af37] to-[#e8c86b] h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Traffic Bar Chart Simulation */}
        <div className="bg-[#0b1328] border border-[#1e2d52] rounded-xl p-6 space-y-4 shadow-lg flex flex-col justify-between">
          <h3 className="font-serif text-lg font-bold text-slate-100 border-b border-[#17223b] pb-2">
            Weekly Traffic Trend
          </h3>
          <div className="h-48 flex items-end justify-between gap-2 pt-4">
            {analytics.dailyVisitors.map((d, idx) => {
              const maxCount = Math.max(...analytics.dailyVisitors.map(v => v.count));
              const heightPct = Math.round((d.count / maxCount) * 100);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10px] text-slate-400 font-mono">{d.count}</span>
                  <div
                    className="w-full bg-gradient-to-t from-[#0d1e40] via-[#d4af37]/80 to-[#d4af37] rounded-t transition-all duration-500 hover:brightness-125"
                    style={{ height: `${heightPct}%` }}
                  ></div>
                  <span className="text-[11px] font-mono text-slate-300">{d.date}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
