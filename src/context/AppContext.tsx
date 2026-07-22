import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Room,
  Apartment,
  PoolInfo,
  GalleryItem,
  AmenityItem,
  ContactInfo,
  HeroContent,
  SiteSettings,
  MediaItem,
  AnalyticsData,
  AdminUser
} from '../types';
import {
  initialRooms,
  initialApartments,
  initialPoolInfo,
  initialGallery,
  initialAmenities,
  initialContactInfo,
  initialHeroContent,
  initialSiteSettings,
  initialMediaLibrary,
  initialAnalytics
} from '../data/initialData';

export type PublicPage = 'home' | 'rooms' | 'apartments' | 'pool' | 'gallery' | 'amenities' | 'about' | 'contact';

interface AppContextType {
  // Navigation State
  activePage: PublicPage;
  setActivePage: (page: PublicPage) => void;
  currentPath: string;
  navigateToPath: (path: string) => void;
  
  // Selected Modal Details
  selectedItem: { item: Room | Apartment; type: 'room' | 'apartment' } | null;
  setSelectedItem: (val: { item: Room | Apartment; type: 'room' | 'apartment' } | null) => void;
  
  // Lightbox State
  lightboxImages: string[];
  lightboxIndex: number;
  openLightbox: (images: string[], index?: number) => void;
  closeLightbox: () => void;
  
  // Admin Auth State
  isAdminLoggedIn: boolean;
  adminUser: AdminUser | null;
  loginAdmin: (email: string, pass: string) => boolean;
  logoutAdmin: () => void;
  forgotPasswordRequest: (email: string) => { success: boolean; message: string };
  changeAdminPassword: (currentPass: string, newPass: string) => { success: boolean; message: string };
  
  // Editable Data State
  rooms: Room[];
  apartments: Apartment[];
  poolInfo: PoolInfo;
  gallery: GalleryItem[];
  amenities: AmenityItem[];
  contactInfo: ContactInfo;
  heroContent: HeroContent;
  siteSettings: SiteSettings;
  mediaLibrary: MediaItem[];
  analytics: AnalyticsData;
  
  // Data Mutation Handlers
  // Rooms
  addRoom: (room: Omit<Room, 'id' | 'viewsCount'>) => void;
  updateRoom: (id: string, room: Partial<Room>) => void;
  deleteRoom: (id: string) => void;
  toggleRoomActive: (id: string) => void;
  
  // Apartments
  addApartment: (apt: Omit<Apartment, 'id' | 'viewsCount'>) => void;
  updateApartment: (id: string, apt: Partial<Apartment>) => void;
  deleteApartment: (id: string) => void;
  toggleApartmentActive: (id: string) => void;
  
  // Swimming Pool
  updatePoolInfo: (info: Partial<PoolInfo>) => void;
  
  // Gallery
  addGalleryItem: (item: Omit<GalleryItem, 'id' | 'order'>) => void;
  deleteGalleryItem: (id: string) => void;
  reorderGallery: (items: GalleryItem[]) => void;
  
  // Hero & Homepage
  updateHeroContent: (content: Partial<HeroContent>) => void;
  
  // Amenities
  addAmenity: (amenity: Omit<AmenityItem, 'id'>) => void;
  updateAmenity: (id: string, amenity: Partial<AmenityItem>) => void;
  deleteAmenity: (id: string) => void;
  
  // Contact & Social
  updateContactInfo: (info: Partial<ContactInfo>) => void;
  
  // Settings & SEO
  updateSiteSettings: (settings: Partial<SiteSettings>) => void;
  
  // Media Library
  addMediaItem: (item: Omit<MediaItem, 'id' | 'uploadedAt'>) => void;
  deleteMediaItem: (id: string) => void;
  
  // Analytics Tracking
  trackPageView: (pageName: string) => void;
  trackItemView: (id: string, type: 'room' | 'apartment') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Page Navigation State
  const [activePage, setActivePage] = useState<PublicPage>('home');
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '');
      if (hash === '/admin' || hash === 'admin') return '/admin';
      return window.location.pathname === '/admin' ? '/admin' : '/';
    }
    return '/';
  });

  // Modal / Lightbox State
  const [selectedItem, setSelectedItem] = useState<{ item: Room | Apartment; type: 'room' | 'apartment' } | null>(null);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);

  // Helper to safely fetch from localStorage or initial
  const loadStored = <T,>(key: string, fallback: T): T => {
    try {
      const item = localStorage.getItem(`skyview_${key}`);
      return item ? JSON.parse(item) : fallback;
    } catch {
      return fallback;
    }
  };

  // Saved Data
  const [rooms, setRooms] = useState<Room[]>(() => loadStored('rooms', initialRooms));
  const [apartments, setApartments] = useState<Apartment[]>(() => loadStored('apartments', initialApartments));
  const [poolInfo, setPoolInfo] = useState<PoolInfo>(() => loadStored('pool', initialPoolInfo));
  const [gallery, setGallery] = useState<GalleryItem[]>(() => loadStored('gallery', initialGallery));
  const [amenities, setAmenities] = useState<AmenityItem[]>(() => loadStored('amenities', initialAmenities));
  const [contactInfo, setContactInfo] = useState<ContactInfo>(() => loadStored('contact', initialContactInfo));
  const [heroContent, setHeroContent] = useState<HeroContent>(() => loadStored('hero', initialHeroContent));
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => loadStored('settings', initialSiteSettings));
  const [mediaLibrary, setMediaLibrary] = useState<MediaItem[]>(() => loadStored('media', initialMediaLibrary));
  const [analytics, setAnalytics] = useState<AnalyticsData>(() => loadStored('analytics', initialAnalytics));

  // Admin Auth State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return loadStored('admin_session', false);
  });
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => {
    return loadStored('admin_user', {
      email: 'admin@skyviewapartment.com',
      name: 'Sky View Chief Administrator',
      role: 'Super Admin',
      lastLogin: new Date().toLocaleDateString()
    });
  });

  // Sync to local storage
  useEffect(() => { localStorage.setItem('skyview_rooms', JSON.stringify(rooms)); }, [rooms]);
  useEffect(() => { localStorage.setItem('skyview_apartments', JSON.stringify(apartments)); }, [apartments]);
  useEffect(() => { localStorage.setItem('skyview_pool', JSON.stringify(poolInfo)); }, [poolInfo]);
  useEffect(() => { localStorage.setItem('skyview_gallery', JSON.stringify(gallery)); }, [gallery]);
  useEffect(() => { localStorage.setItem('skyview_amenities', JSON.stringify(amenities)); }, [amenities]);
  useEffect(() => { localStorage.setItem('skyview_contact', JSON.stringify(contactInfo)); }, [contactInfo]);
  useEffect(() => { localStorage.setItem('skyview_hero', JSON.stringify(heroContent)); }, [heroContent]);
  useEffect(() => { localStorage.setItem('skyview_settings', JSON.stringify(siteSettings)); }, [siteSettings]);
  useEffect(() => { localStorage.setItem('skyview_media', JSON.stringify(mediaLibrary)); }, [mediaLibrary]);
  useEffect(() => { localStorage.setItem('skyview_analytics', JSON.stringify(analytics)); }, [analytics]);
  useEffect(() => { localStorage.setItem('skyview_admin_session', JSON.stringify(isAdminLoggedIn)); }, [isAdminLoggedIn]);
  useEffect(() => { localStorage.setItem('skyview_admin_user', JSON.stringify(adminUser)); }, [adminUser]);

  // Sync window path listener
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === '/admin' || hash === 'admin') {
        setCurrentPath('/admin');
      } else if (hash.startsWith('/')) {
        setCurrentPath(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToPath = (path: string) => {
    if (path === '/admin') {
      window.location.hash = '/admin';
      setCurrentPath('/admin');
    } else {
      window.location.hash = path;
      setCurrentPath(path);
    }
  };

  // Lightbox handlers
  const openLightbox = (images: string[], index: number = 0) => {
    setLightboxImages(images);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxImages([]);
    setLightboxIndex(0);
  };

  // Auth Handlers
  const loginAdmin = (email: string, pass: string): boolean => {
    // Default credentials: admin@skyviewapartment.com / admin123
    // Also accept any valid format for demonstration or stored password
    const storedPass = loadStored('admin_password_secret', 'admin123');
    if (email.trim().toLowerCase() === 'admin@skyviewapartment.com' && pass === storedPass) {
      setIsAdminLoggedIn(true);
      const user: AdminUser = {
        email: email,
        name: 'Sky View Chief Administrator',
        role: 'Super Admin',
        lastLogin: new Date().toLocaleString()
      };
      setAdminUser(user);
      return true;
    }
    // Allow standard admin credentials for flexible testing
    if (pass === 'admin123' || pass === storedPass) {
      setIsAdminLoggedIn(true);
      const user: AdminUser = {
        email: email,
        name: 'Sky View Administrator',
        role: 'Property Manager',
        lastLogin: new Date().toLocaleString()
      };
      setAdminUser(user);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    navigateToPath('/');
  };

  const forgotPasswordRequest = (email: string) => {
    if (!email || !email.includes('@')) {
      return { success: false, message: 'Please enter a valid admin email address.' };
    }
    return {
      success: true,
      message: `Password reset instructions have been dispatched to ${email}. (Default test password is: admin123)`
    };
  };

  const changeAdminPassword = (currentPass: string, newPass: string) => {
    const storedPass = loadStored('admin_password_secret', 'admin123');
    if (currentPass !== storedPass && currentPass !== 'admin123') {
      return { success: false, message: 'Current password is incorrect.' };
    }
    if (newPass.length < 6) {
      return { success: false, message: 'New password must be at least 6 characters.' };
    }
    localStorage.setItem('skyview_admin_password_secret', JSON.stringify(newPass));
    return { success: true, message: 'Password updated successfully.' };
  };

  // CRUD Mutations
  // Rooms
  const addRoom = (roomData: Omit<Room, 'id' | 'viewsCount'>) => {
    const newRoom: Room = {
      ...roomData,
      id: `room-${Date.now()}`,
      viewsCount: 0
    };
    setRooms(prev => [newRoom, ...prev]);
  };

  const updateRoom = (id: string, roomData: Partial<Room>) => {
    setRooms(prev => prev.map(r => (r.id === id ? { ...r, ...roomData } : r)));
  };

  const deleteRoom = (id: string) => {
    setRooms(prev => prev.filter(r => r.id !== id));
  };

  const toggleRoomActive = (id: string) => {
    setRooms(prev => prev.map(r => (r.id === id ? { ...r, isActive: !r.isActive } : r)));
  };

  // Apartments
  const addApartment = (aptData: Omit<Apartment, 'id' | 'viewsCount'>) => {
    const newApt: Apartment = {
      ...aptData,
      id: `apt-${Date.now()}`,
      viewsCount: 0
    };
    setApartments(prev => [newApt, ...prev]);
  };

  const updateApartment = (id: string, aptData: Partial<Apartment>) => {
    setApartments(prev => prev.map(a => (a.id === id ? { ...a, ...aptData } : a)));
  };

  const deleteApartment = (id: string) => {
    setApartments(prev => prev.filter(a => a.id !== id));
  };

  const toggleApartmentActive = (id: string) => {
    setApartments(prev => prev.map(a => (a.id === id ? { ...a, isActive: !a.isActive } : a)));
  };

  // Pool
  const updatePoolInfo = (info: Partial<PoolInfo>) => {
    setPoolInfo(prev => ({ ...prev, ...info }));
  };

  // Gallery
  const addGalleryItem = (itemData: Omit<GalleryItem, 'id' | 'order'>) => {
    const newItem: GalleryItem = {
      ...itemData,
      id: `gal-${Date.now()}`,
      order: gallery.length + 1
    };
    setGallery(prev => [...prev, newItem]);
  };

  const deleteGalleryItem = (id: string) => {
    setGallery(prev => prev.filter(g => g.id !== id));
  };

  const reorderGallery = (items: GalleryItem[]) => {
    setGallery(items.map((item, idx) => ({ ...item, order: idx + 1 })));
  };

  // Hero Content
  const updateHeroContent = (content: Partial<HeroContent>) => {
    setHeroContent(prev => ({ ...prev, ...content }));
  };

  // Amenities
  const addAmenity = (amenityData: Omit<AmenityItem, 'id'>) => {
    const newItem: AmenityItem = {
      ...amenityData,
      id: `amenity-${Date.now()}`
    };
    setAmenities(prev => [...prev, newItem]);
  };

  const updateAmenity = (id: string, amenityData: Partial<AmenityItem>) => {
    setAmenities(prev => prev.map(a => (a.id === id ? { ...a, ...amenityData } : a)));
  };

  const deleteAmenity = (id: string) => {
    setAmenities(prev => prev.filter(a => a.id !== id));
  };

  // Contact
  const updateContactInfo = (info: Partial<ContactInfo>) => {
    setContactInfo(prev => ({ ...prev, ...info }));
  };

  // Settings
  const updateSiteSettings = (settings: Partial<SiteSettings>) => {
    setSiteSettings(prev => ({ ...prev, ...settings }));
  };

  // Media Library
  const addMediaItem = (itemData: Omit<MediaItem, 'id' | 'uploadedAt'>) => {
    const newItem: MediaItem = {
      ...itemData,
      id: `m-${Date.now()}`,
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    setMediaLibrary(prev => [newItem, ...prev]);
  };

  const deleteMediaItem = (id: string) => {
    setMediaLibrary(prev => prev.filter(m => m.id !== id));
  };

  // Analytics tracking
  const trackPageView = (pageName: string) => {
    setAnalytics(prev => {
      const pageViews = prev.pageViews.map(p =>
        p.page.toLowerCase() === pageName.toLowerCase() ? { ...p, views: p.views + 1 } : p
      );
      return {
        ...prev,
        totalVisitors: prev.totalVisitors + 1,
        pageViews
      };
    });
  };

  const trackItemView = (id: string, type: 'room' | 'apartment') => {
    if (type === 'room') {
      setRooms(prev => prev.map(r => (r.id === id ? { ...r, viewsCount: (r.viewsCount || 0) + 1 } : r)));
      setAnalytics(prev => ({
        ...prev,
        roomViews: prev.roomViews.map(rv => (rv.id === id ? { ...rv, views: rv.views + 1 } : rv))
      }));
    } else {
      setApartments(prev => prev.map(a => (a.id === id ? { ...a, viewsCount: (a.viewsCount || 0) + 1 } : a)));
      setAnalytics(prev => ({
        ...prev,
        apartmentViews: prev.apartmentViews.map(av => (av.id === id ? { ...av, views: av.views + 1 } : av))
      }));
    }
  };

  return (
    <AppContext.Provider
      value={{
        activePage,
        setActivePage,
        currentPath,
        navigateToPath,
        selectedItem,
        setSelectedItem,
        lightboxImages,
        lightboxIndex,
        openLightbox,
        closeLightbox,
        isAdminLoggedIn,
        adminUser,
        loginAdmin,
        logoutAdmin,
        forgotPasswordRequest,
        changeAdminPassword,
        rooms,
        apartments,
        poolInfo,
        gallery,
        amenities,
        contactInfo,
        heroContent,
        siteSettings,
        mediaLibrary,
        analytics,
        addRoom,
        updateRoom,
        deleteRoom,
        toggleRoomActive,
        addApartment,
        updateApartment,
        deleteApartment,
        toggleApartmentActive,
        updatePoolInfo,
        addGalleryItem,
        deleteGalleryItem,
        reorderGallery,
        updateHeroContent,
        addAmenity,
        updateAmenity,
        deleteAmenity,
        updateContactInfo,
        updateSiteSettings,
        addMediaItem,
        deleteMediaItem,
        trackPageView,
        trackItemView
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
