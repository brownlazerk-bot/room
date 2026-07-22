import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { SimulatorHeader } from './components/public/SimulatorHeader';
import { Navbar } from './components/public/Navbar';
import { Footer } from './components/public/Footer';
import { DetailModal } from './components/public/DetailModal';
import { LightboxModal } from './components/public/LightboxModal';

// Public Views
import { HomeView } from './views/public/HomeView';
import { RoomsView } from './views/public/RoomsView';
import { ApartmentsView } from './views/public/ApartmentsView';
import { PoolView } from './views/public/PoolView';
import { GalleryView } from './views/public/GalleryView';
import { AmenitiesView } from './views/public/AmenitiesView';
import { AboutView } from './views/public/AboutView';
import { ContactView } from './views/public/ContactView';

// Admin Views
import { AdminForbidden } from './views/admin/AdminForbidden';
import { AdminLayout, AdminTab } from './views/admin/AdminLayout';
import { AdminDashboardView } from './views/admin/AdminDashboardView';
import { AdminRoomsView } from './views/admin/AdminRoomsView';
import { AdminApartmentsView } from './views/admin/AdminApartmentsView';
import { AdminPoolView } from './views/admin/AdminPoolView';
import { AdminGalleryView } from './views/admin/AdminGalleryView';
import { AdminHomepageView } from './views/admin/AdminHomepageView';
import { AdminAmenitiesView } from './views/admin/AdminAmenitiesView';
import { AdminContactView } from './views/admin/AdminContactView';
import { AdminSettingsView } from './views/admin/AdminSettingsView';
import { AdminMediaView } from './views/admin/AdminMediaView';
import { AdminProfileView } from './views/admin/AdminProfileView';

const MainAppContent: React.FC = () => {
  const { currentPath, activePage, adminUser } = useApp();

  const isAdminRoute = currentPath.startsWith('/admin') || activePage === 'admin';

  // Render Admin View if on /admin
  if (isAdminRoute) {
    if (!adminUser) {
      return (
        <div className="min-h-screen bg-[#050814] flex flex-col">
          <SimulatorHeader />
          <AdminForbidden />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#070c1a] flex flex-col">
        <SimulatorHeader />
        <AdminLayout>
          {(activeTab: AdminTab) => {
            switch (activeTab) {
              case 'dashboard':
                return <AdminDashboardView />;
              case 'rooms':
                return <AdminRoomsView />;
              case 'apartments':
                return <AdminApartmentsView />;
              case 'pool':
                return <AdminPoolView />;
              case 'gallery':
                return <AdminGalleryView />;
              case 'homepage':
                return <AdminHomepageView />;
              case 'amenities':
                return <AdminAmenitiesView />;
              case 'contact':
                return <AdminContactView />;
              case 'settings':
                return <AdminSettingsView />;
              case 'media':
                return <AdminMediaView />;
              case 'profile':
                return <AdminProfileView />;
              default:
                return <AdminDashboardView />;
            }
          }}
        </AdminLayout>
      </div>
    );
  }

  // Render Public Website
  const renderPublicView = () => {
    switch (activePage) {
      case 'home':
        return <HomeView />;
      case 'rooms':
        return <RoomsView />;
      case 'apartments':
        return <ApartmentsView />;
      case 'pool':
        return <PoolView />;
      case 'gallery':
        return <GalleryView />;
      case 'amenities':
        return <AmenitiesView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#070c1a] text-slate-100 font-sans flex flex-col selection:bg-[#d4af37] selection:text-black">
      <SimulatorHeader />
      <Navbar />

      <main className="flex-1">
        {renderPublicView()}
      </main>

      <Footer />

      {/* Global Modals */}
      <DetailModal />
      <LightboxModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
