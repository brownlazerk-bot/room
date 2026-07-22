import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  BedDouble,
  Building,
  Waves,
  Image as ImageIcon,
  Home as HomeIcon,
  Sparkles,
  PhoneCall,
  Settings,
  FolderOpen,
  User,
  LogOut,
  ExternalLink,
  Menu,
  X
} from 'lucide-react';

export type AdminTab =
  | 'dashboard'
  | 'rooms'
  | 'apartments'
  | 'pool'
  | 'gallery'
  | 'homepage'
  | 'amenities'
  | 'contact'
  | 'settings'
  | 'media'
  | 'profile';

interface AdminLayoutProps {
  children: (activeTab: AdminTab) => React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { adminUser, logoutAdmin, navigateToPath } = useApp();
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const menuItems: { id: AdminTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Analytics Dashboard', icon: LayoutDashboard },
    { id: 'rooms', label: 'Rooms Management', icon: BedDouble },
    { id: 'apartments', label: 'Apartments Management', icon: Building },
    { id: 'pool', label: 'Swimming Pool', icon: Waves },
    { id: 'gallery', label: 'Photo Gallery', icon: ImageIcon },
    { id: 'homepage', label: 'Homepage Content', icon: HomeIcon },
    { id: 'amenities', label: 'Amenities Editor', icon: Sparkles },
    { id: 'contact', label: 'Contact & Socials', icon: PhoneCall },
    { id: 'settings', label: 'Website & SEO Settings', icon: Settings },
    { id: 'media', label: 'Media Storage Library', icon: FolderOpen },
    { id: 'profile', label: 'Admin Security Profile', icon: User }
  ];

  const handleTabSelect = (tab: AdminTab) => {
    setActiveTab(tab);
    setMobileSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#070c1a] text-slate-100 flex flex-col font-sans">
      {/* Top Admin Header */}
      <header className="bg-[#0b1328] border-b border-[#1e2d52] sticky top-0 z-30 px-4 sm:px-6 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white rounded bg-[#152347]"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#d4af37] to-[#806110] p-0.5">
              <div className="w-full h-full bg-[#070c1a] rounded-full flex items-center justify-center font-serif text-[#d4af37] font-bold text-sm">
                S
              </div>
            </div>
            <div>
              <span className="block font-serif text-sm font-bold text-slate-100">
                SKY VIEW MANAGEMENT
              </span>
              <span className="block text-[9px] uppercase tracking-widest text-[#d4af37]">
                Hidden Administration Portal
              </span>
            </div>
          </div>
        </div>

        {/* Top Right Controls */}
        <div className="flex items-center space-x-3 text-xs">
          <button
            onClick={() => navigateToPath('/')}
            className="px-3 py-1.5 rounded bg-[#111c38] hover:bg-[#1a2c58] text-slate-300 border border-[#1e2d52] transition-colors flex items-center space-x-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#d4af37]" />
            <span className="hidden sm:inline">Preview Public Website</span>
          </button>

          <div className="hidden sm:flex flex-col text-right">
            <span className="font-semibold text-slate-200">{adminUser?.name || 'Admin'}</span>
            <span className="text-[10px] text-slate-400 font-mono">{adminUser?.email}</span>
          </div>

          <button
            onClick={logoutAdmin}
            className="px-3 py-1.5 rounded bg-rose-950/80 hover:bg-rose-900 border border-rose-500/40 text-rose-300 transition-colors flex items-center space-x-1 font-semibold"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Admin Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <aside className={`
          fixed lg:static inset-y-0 left-0 z-20 w-64 bg-[#091124] border-r border-[#1e2d52] flex flex-col justify-between transition-transform duration-300 pt-14 lg:pt-0
          ${mobileSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="p-4 space-y-1 overflow-y-auto">
            <div className="px-3 py-2 text-[10px] uppercase font-mono tracking-[0.2em] text-[#d4af37] font-semibold">
              Management Modules
            </div>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabSelect(item.id)}
                  className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#d4af37] text-[#070c1a] font-bold shadow-md'
                      : 'text-slate-300 hover:bg-[#111c38] hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#070c1a]' : 'text-[#d4af37]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-4 border-t border-[#1e2d52] bg-[#050814] text-[10px] text-slate-400 font-mono space-y-1">
            <p>Role: <span className="text-[#d4af37]">{adminUser?.role}</span></p>
            <p>Last Login: {adminUser?.lastLogin}</p>
          </div>
        </aside>

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#050814]">
          {children(activeTab)}
        </main>
      </div>
    </div>
  );
};
