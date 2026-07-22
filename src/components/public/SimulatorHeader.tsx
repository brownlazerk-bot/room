import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Globe, Lock, ArrowRight } from 'lucide-react';

export const SimulatorHeader: React.FC = () => {
  const { currentPath, navigateToPath } = useApp();
  const [inputUrl, setInputUrl] = useState(currentPath === '/admin' ? 'https://skyviewapartment.com/admin' : 'https://skyviewapartment.com');
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    if (inputUrl.includes('/admin') || inputUrl.trim() === '/admin') {
      navigateToPath('/admin');
      setInputUrl('https://skyviewapartment.com/admin');
    } else {
      navigateToPath('/');
      setInputUrl('https://skyviewapartment.com');
    }
  };

  return (
    <div className="bg-[#070c1a] border-b border-[#1e293b] text-xs text-slate-400 py-1 px-3 flex items-center justify-between font-mono z-50">
      <div className="flex items-center space-x-2">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span className="text-slate-400 hidden sm:inline">URL Bar Simulator:</span>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 max-w-xl mx-2">
        <div className="flex items-center bg-[#0d162d] border border-[#233256] rounded px-2.5 py-1 text-slate-200">
          {currentPath === '/admin' ? (
            <Lock className="w-3.5 h-3.5 text-[#d4af37] mr-1.5 shrink-0" />
          ) : (
            <Globe className="w-3.5 h-3.5 text-slate-400 mr-1.5 shrink-0" />
          )}
          <input
            type="text"
            value={isEditing ? inputUrl : (currentPath === '/admin' ? 'https://skyviewapartment.com/admin' : 'https://skyviewapartment.com')}
            onFocus={() => setIsEditing(true)}
            onChange={(e) => setInputUrl(e.target.value)}
            className="bg-transparent border-none text-xs text-slate-200 focus:outline-none w-full font-mono placeholder-slate-500"
            placeholder="Type /admin or URL..."
          />
          <button type="submit" className="text-slate-400 hover:text-[#d4af37] ml-1 p-0.5">
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>

      <div className="flex items-center space-x-2 text-[10px] text-slate-400">
        <span className="bg-[#172342] px-1.5 py-0.5 rounded text-amber-300 border border-amber-500/20">
          Type <code className="text-[#d4af37] font-bold">/admin</code> above
        </span>
      </div>
    </div>
  );
};
