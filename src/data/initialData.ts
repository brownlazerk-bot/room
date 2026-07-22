import { Room, Apartment, PoolInfo, GalleryItem, AmenityItem, ContactInfo, HeroContent, SiteSettings, MediaItem, AnalyticsData } from '../types';

export const initialRooms: Room[] = [
  {
    id: 'room-1',
    title: 'Sky Executive Suite',
    type: 'Executive Suite',
    price: 380,
    period: 'night',
    capacity: 2,
    sizeSqFt: 650,
    description: 'Perched on high floors with panoramic city skylines. Features floor-to-ceiling soundproof glass, custom Italian marble bath, plush king bed with 800-thread Egyptian linen, and a dedicated workspace.',
    amenities: ['Panoramic Skyline View', 'King Size Bed', 'Marble Bathroom', 'Rain Shower & Tub', 'High-Speed Wi-Fi 6', 'Nespresso Coffee Bar', 'Smart Room Control', '24/7 Room Service'],
    primaryImage: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'
    ],
    status: 'Available',
    isActive: true,
    featured: true,
    viewsCount: 1420
  },
  {
    id: 'room-2',
    title: 'Crown Presidential Room',
    type: 'Presidential Suite',
    price: 750,
    period: 'night',
    capacity: 3,
    sizeSqFt: 1100,
    description: 'An oasis of luxury offering a private terrace with heated Jacuzzi, separate living room, designer furniture, and full butler service available upon request.',
    amenities: ['Private Terrace with Jacuzzi', 'Butler Service', 'Custom Bar Lounge', 'Dyson Airwrap Suite', 'Sonos Sound System', 'Walk-in Closet', 'Complimentary Champagne'],
    primaryImage: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80'
    ],
    status: 'Available',
    isActive: true,
    featured: true,
    viewsCount: 2180
  },
  {
    id: 'room-3',
    title: 'Deluxe Sunset View Room',
    type: 'Deluxe Room',
    price: 260,
    period: 'night',
    capacity: 2,
    sizeSqFt: 480,
    description: 'Engineered for tranquil relaxation with west-facing golden hour views, ambient mood lighting, motorized blackout shades, and an oversized soaked tub.',
    amenities: ['Golden Hour Views', 'Motorized Shades', 'Deep Soaking Tub', '55" OLED TV', 'Organic Spa Amenities', 'Daily Housekeeping'],
    primaryImage: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80'
    ],
    status: 'Reserved',
    isActive: true,
    featured: false,
    viewsCount: 980
  },
  {
    id: 'room-4',
    title: 'Junior Ambassador Room',
    type: 'Junior Suite',
    price: 320,
    period: 'night',
    capacity: 2,
    sizeSqFt: 540,
    description: 'Modern luxury meets cozy elegance. Features a seating nook, bespoke wooden paneling, workstation, and direct access to the VIP Executive Lounge.',
    amenities: ['Executive Lounge Access', 'Workstation', 'Seating Nook', 'Minibar Selection', 'Complimentary Breakfast'],
    primaryImage: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80'
    ],
    status: 'Occupied',
    isActive: true,
    featured: false,
    viewsCount: 750
  }
];

export const initialApartments: Apartment[] = [
  {
    id: 'apt-1',
    title: 'The Sky View Penthouse Residence',
    type: 'Penthouse Residence',
    price: 4500,
    period: 'month',
    bedrooms: 3,
    bathrooms: 3.5,
    sizeSqFt: 2800,
    description: 'The pinnacle of luxury urban living. Occupying the entire top floor with 360-degree skyline and ocean views, private elevator access, designer gourmet kitchen, and expansive private rooftop terrace.',
    amenities: ['Private Elevator Entry', '360 Skylines & Ocean Views', 'Private Rooftop Terrace', 'Gourmet Chef Kitchen', 'Sub-Zero & Wolf Appliances', 'Smart Home Automation', '3 Reserved Parking Spots', '24/7 Concierge Service'],
    primaryImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    status: 'Available',
    isActive: true,
    featured: true,
    viewsCount: 3120
  },
  {
    id: 'apt-2',
    title: 'Grand Royal 2-Bedroom Suite Apartment',
    type: '2-Bedroom Luxury Suite',
    price: 2800,
    period: 'month',
    bedrooms: 2,
    bathrooms: 2,
    sizeSqFt: 1650,
    description: 'Designed for long-stay professionals and discerning travelers. Comes fully furnished with custom Italian furnishings, open-plan living, dining area, and wrap-around glass balcony.',
    amenities: ['Wrap-Around Balcony', 'Fully Furnished by Poliform', 'In-Unit Washer & Dryer', 'Floor-to-Ceiling Windows', 'High Speed Fiber Network', 'Underground Garage Parking'],
    primaryImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80'
    ],
    status: 'Available',
    isActive: true,
    featured: true,
    viewsCount: 1890
  },
  {
    id: 'apt-3',
    title: 'Aura Executive 1-Bedroom Loft',
    type: '1-Bedroom Loft',
    price: 1950,
    period: 'month',
    bedrooms: 1,
    bathrooms: 1.5,
    sizeSqFt: 1100,
    description: 'A stylish double-height loft featuring mezzanine sleeping quarters, designer acoustic paneling, state-of-the-art kitchen, and full access to pool, gym, and spa facilities.',
    amenities: ['Double-Height Ceiling', 'Mezzanine Suite', 'Bespoke Lighting', 'Full Kitchen Facilities', 'Spa & Pool Access'],
    primaryImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
    ],
    status: 'Reserved',
    isActive: true,
    featured: false,
    viewsCount: 1240
  }
];

export const initialPoolInfo: PoolInfo = {
  title: 'Rooftop Infinity Pool & Sky Lounge',
  subtitle: 'A Glass-Edged Sanctuary 40 Stories Above The City',
  description: 'Unwind at our signature heated rooftop infinity pool, featuring 180-degree unobstructed views of the city skyline and coast line. Experience private poolside cabanas, chilled towel service, temperature-controlled waters, and an artisanal cocktail bar.',
  operatingHours: '06:00 AM - 11:00 PM Daily',
  depth: '1.2m to 2.4m (4ft to 8ft)',
  temperature: '28°C (82°F) Year-Round Climate Controlled',
  features: [
    'Heated Infinity Glass Edge',
    'Private VIP Sunbed Cabanas',
    'Submerged Pool Lounge Seating',
    'Poolside Artisanal Bar & Kitchen',
    'Sunset Ambient DJ Sessions',
    'Underwater Acoustic Sound System',
    'Complimentary UV Protection & Towel Service'
  ],
  heroImage: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1600&q=80',
  galleryImages: [
    'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80'
  ],
  rules: [
    'Access exclusive to residents and registered hotel guests.',
    'Children under 14 must be accompanied by an adult.',
    'Proper swim attire is required at all times.',
    'No glass containers around the pool deck area.',
    'Cabana reservations available via VIP concierge.'
  ]
};

export const initialGallery: GalleryItem[] = [
  { id: 'gal-1', title: 'Sky Executive Bedroom Suite', category: 'Rooms', imageUrl: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80', order: 1 },
  { id: 'gal-2', title: 'Penthouse Living Room', category: 'Apartments', imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80', order: 2 },
  { id: 'gal-3', title: 'Rooftop Infinity Sunset', category: 'Pool', imageUrl: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80', order: 3 },
  { id: 'gal-4', title: 'Architectural Facade at Dusk', category: 'Architecture', imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80', order: 4 },
  { id: 'gal-5', title: 'Presidential Marble Bathroom', category: 'Rooms', imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80', order: 5 },
  { id: 'gal-6', title: 'The Sky Bar Lounge', category: 'Dining', imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80', order: 6 },
  { id: 'gal-7', title: 'Wellness Spa & Sauna Room', category: 'Amenities', imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80', order: 7 },
  { id: 'gal-8', title: '2-Bedroom Apartment Balcony View', category: 'Apartments', imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', order: 8 }
];

export const initialAmenities: AmenityItem[] = [
  { id: 'amenity-1', title: 'Rooftop Infinity Pool', description: '40 stories up with heated climate control, cabanas, and panoramic city vistas.', iconName: 'Waves', isFeatured: true, category: 'Wellness' },
  { id: 'amenity-2', title: '24/7 VIP Concierge', description: 'Personalized service, private jet bookings, fine dining reservations, and valet.', iconName: 'Crown', isFeatured: true, category: 'Services' },
  { id: 'amenity-3', title: 'State-of-the-Art Gym', description: 'Technogym equipment, personal trainers, pilates studio, and yoga deck.', iconName: 'Dumbbell', isFeatured: true, category: 'Wellness' },
  { id: 'amenity-4', title: 'Luxury Spa & Sauna', description: 'Aromatherapy steam rooms, Finnish saunas, cold plunge, and private treatment rooms.', iconName: 'Sparkles', isFeatured: true, category: 'Wellness' },
  { id: 'amenity-5', title: 'Private Helipad Access', description: 'Direct rooftop helipad landing with security transfer and lounge.', iconName: 'Compass', isFeatured: true, category: 'Building' },
  { id: 'amenity-6', title: 'Fine Dining Restaurant', description: 'Michelin-starred culinary experiences served directly to your balcony or suite.', iconName: 'Utensils', isFeatured: true, category: 'Building' },
  { id: 'amenity-7', title: 'Underground Valet Garage', description: 'EV superchargers, climate-controlled parking, and 24/7 security surveillance.', iconName: 'Car', isFeatured: false, category: 'Building' },
  { id: 'amenity-8', title: 'Executive Wine Cellar', description: 'Private Sommelier lockers, tasting room, and temperature-controlled storage.', iconName: 'Wine', isFeatured: false, category: 'Services' }
];

export const initialContactInfo: ContactInfo = {
  phone1: '+1 (800) 888-7599',
  phone2: '+1 (310) 555-0199',
  whatsappNumber: '+13105550199',
  whatsappDefaultMessage: 'Hello Sky View Apartment Concierge, I would like to inquire about availability.',
  email: 'concierge@skyviewapartment.com',
  address: '880 Skyview Boulevard, Beverly Hills / Tower District, CA 90210',
  workingHours: '24/7 Round-the-Clock VIP Service',
  googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26430.39323219438!2d-118.4116812!3d34.0736204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379279721dd!2sBeverly%20Hills%2C%20CA!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus',
  googleMapsDirectionsUrl: 'https://maps.google.com',
  socials: {
    instagram: 'https://instagram.com/skyviewapartment',
    facebook: 'https://facebook.com/skyviewapartment',
    linkedin: 'https://linkedin.com/company/skyviewapartment',
    twitter: 'https://twitter.com/skyviewapt'
  }
};

export const initialHeroContent: HeroContent = {
  heading: 'Redefining Luxury Above The Clouds',
  subheading: 'Sky View Apartment & Executive Residences',
  tagline: 'Experience unparalleled architectural mastery, panoramic skyline views, and bespoke concierge living.',
  bgImageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2000&q=80',
  secondaryBgImages: [
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2000&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80',
    'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=2000&q=80'
  ],
  ctaButtonText: 'Explore Residences',
  ctaButtonLink: 'apartments',
  welcomeTitle: 'Welcome to Sky View Apartment',
  welcomeSubtitle: 'Where High-Altitude Serenity Meets Modern Sophistication',
  welcomeDescription: 'Designed by internationally acclaimed architects, Sky View Apartment soars high above the metropolitan skyline. Offering pristine residential suites, world-class amenities, and an atmosphere crafted for those who accept nothing short of perfection.',
  welcomeImage1: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  welcomeImage2: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80'
};

export const initialSiteSettings: SiteSettings = {
  siteName: 'Sky View Apartment',
  tagline: 'Ultra Luxury Residences & Suites',
  logoUrl: '',
  faviconUrl: '',
  primaryColor: '#d4af37',
  accentColor: '#0b1329',
  metaTitle: 'Sky View Apartment | Luxury Suites & Residences',
  metaDescription: 'Discover Sky View Apartment. Premier luxury rooms, penthouse residences, rooftop infinity pool, and world-class concierge service.',
  metaKeywords: 'Sky View Apartment, luxury apartments, luxury suite, rooftop infinity pool, penthouse rental, executive accommodation'
};

export const initialMediaLibrary: MediaItem[] = [
  { id: 'm-1', name: 'skyview_hero.jpg', url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80', size: '2.4 MB', uploadedAt: '2026-06-15', category: 'Hero' },
  { id: 'm-2', name: 'penthouse_main.jpg', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80', size: '3.1 MB', uploadedAt: '2026-06-16', category: 'Apartments' },
  { id: 'm-3', name: 'executive_suite.jpg', url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80', size: '1.8 MB', uploadedAt: '2026-06-17', category: 'Rooms' },
  { id: 'm-4', name: 'infinity_pool.jpg', url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80', size: '4.0 MB', uploadedAt: '2026-06-18', category: 'Pool' }
];

export const initialAnalytics: AnalyticsData = {
  totalVisitors: 12480,
  pageViews: [
    { page: 'Home', views: 5820 },
    { page: 'Rooms', views: 3100 },
    { page: 'Apartments', views: 2450 },
    { page: 'Swimming Pool', views: 1890 },
    { page: 'Gallery', views: 1420 },
    { page: 'Amenities', views: 980 },
    { page: 'About', views: 760 },
    { page: 'Contact', views: 1150 }
  ],
  roomViews: [
    { id: 'room-1', title: 'Sky Executive Suite', views: 1420 },
    { id: 'room-2', title: 'Crown Presidential Room', views: 2180 },
    { id: 'room-3', title: 'Deluxe Sunset View Room', views: 980 },
    { id: 'room-4', title: 'Junior Ambassador Room', views: 750 }
  ],
  apartmentViews: [
    { id: 'apt-1', title: 'The Sky View Penthouse Residence', views: 3120 },
    { id: 'apt-2', title: 'Grand Royal 2-Bedroom Suite Apartment', views: 1890 },
    { id: 'apt-3', title: 'Aura Executive 1-Bedroom Loft', views: 1240 }
  ],
  dailyVisitors: [
    { date: 'Mon', count: 1240 },
    { date: 'Tue', count: 1480 },
    { date: 'Wed', count: 1650 },
    { date: 'Thu', count: 1820 },
    { date: 'Fri', count: 2100 },
    { date: 'Sat', count: 2450 },
    { date: 'Sun', count: 2240 }
  ]
};
