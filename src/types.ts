export type AvailabilityStatus = 'Available' | 'Reserved' | 'Occupied';

export interface Room {
  id: string;
  title: string;
  type: string; // e.g. "Executive Suite", "Deluxe Ocean View", "Presidential Suite"
  price: number;
  period: 'night' | 'month';
  capacity: number;
  sizeSqFt: number;
  description: string;
  amenities: string[];
  primaryImage: string;
  images: string[];
  status: AvailabilityStatus;
  isActive: boolean;
  featured?: boolean;
  viewsCount?: number;
}

export interface Apartment {
  id: string;
  title: string;
  type: string; // e.g. "Penthouse Residence", "2-Bedroom Luxury Suite", "Sky Villa"
  price: number;
  period: 'night' | 'month';
  bedrooms: number;
  bathrooms: number;
  sizeSqFt: number;
  description: string;
  amenities: string[];
  primaryImage: string;
  images: string[];
  status: AvailabilityStatus;
  isActive: boolean;
  featured?: boolean;
  viewsCount?: number;
}

export interface PoolInfo {
  title: string;
  subtitle: string;
  description: string;
  operatingHours: string;
  depth: string;
  temperature: string;
  features: string[];
  heroImage: string;
  galleryImages: string[];
  rules: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'All' | 'Rooms' | 'Apartments' | 'Pool' | 'Architecture' | 'Amenities' | 'Dining';
  imageUrl: string;
  order: number;
}

export interface AmenityItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon identifier
  isFeatured: boolean;
  category: 'Building' | 'In-Room' | 'Wellness' | 'Services';
}

export interface ContactInfo {
  phone1: string;
  phone2: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  email: string;
  address: string;
  workingHours: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  socials: {
    instagram: string;
    facebook: string;
    linkedin: string;
    twitter: string;
  };
}

export interface HeroContent {
  heading: string;
  subheading: string;
  tagline: string;
  bgImageUrl: string;
  secondaryBgImages: string[];
  ctaButtonText: string;
  ctaButtonLink: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  welcomeDescription: string;
  welcomeImage1: string;
  welcomeImage2: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoUrl: string;
  faviconUrl: string;
  primaryColor: string; // e.g. #d4af37
  accentColor: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  size: string;
  uploadedAt: string;
  category: string;
}

export interface AnalyticsData {
  totalVisitors: number;
  pageViews: { page: string; views: number }[];
  roomViews: { id: string; title: string; views: number }[];
  apartmentViews: { id: string; title: string; views: number }[];
  dailyVisitors: { date: string; count: number }[];
}

export interface AdminUser {
  email: string;
  name: string;
  role: string;
  lastLogin: string;
}
