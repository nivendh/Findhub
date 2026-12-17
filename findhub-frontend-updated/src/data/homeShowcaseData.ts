export interface HeroPromoCard {
  id: string;
  title: string;
  subtitle: string;
  gradient: string;
  image: string;
  to: string;
}

export type CategoryTileGroup = 'home' | 'food' | 'health' | 'property';

export interface CategoryTileItem {
  id: string;
  label: string;
  query: string;
  group: CategoryTileGroup;
  tintClass: string;
  categorySlug?: string;
  badge?: string;
  isPhotoCard?: boolean;
  photoUrl?: string;
}

export interface BentoGroup {
  id: string;
  title: string;
  items: {
    label: string;
    image: string;
    query: string;
    categorySlug?: string;
  }[];
}

export interface HorizontalShowcaseCard {
  id: string;
  title: string;
  image: string;
  query: string;
  categorySlug?: string;
}

export interface PopularSearchCard {
  id: string;
  title: string;
  image: string;
  categoryId: number;
  query: string;
}

export interface MovieReviewCard {
  id: string;
  title: string;
  format: string;
  ratingPct: number;
  poster: string;
}

export const HERO_SLIDES = [
  {
    id: 'winter',
    titlePrefix: "Winter's",
    titleHighlight: 'Here!',
    subtitle: 'Find Blankets, Coats, Geyser Repairs, and More.',
    ctaLabel: 'Explore Now',
    ctaTo: '/search?q=AC%20Repair',
    bgGradient: 'from-[#0D6EFD] via-[#2563EB] to-[#3B82F6]',
    featureImage:
      'https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=700&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'best-deal',
    titlePrefix: 'Get Best',
    titleHighlight: 'Deals!',
    subtitle: 'Compare quotes from top 3–5 verified local pros in under 2 minutes.',
    ctaLabel: 'Get Quotes Free',
    ctaTo: '/search',
    bgGradient: 'from-[#0052CC] via-[#0076D7] to-[#0095FF]',
    featureImage:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=700&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'rentals',
    titlePrefix: 'Zero Brokerage',
    titleHighlight: 'Rentals!',
    subtitle: 'Direct-owner 1BHK, 2BHK, and verified PGs near your locality.',
    ctaLabel: 'Browse Homes',
    ctaTo: '/search?category=rentals-pgs',
    bgGradient: 'from-[#4F46E5] via-[#6366F1] to-[#3B82F6]',
    featureImage:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=700&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=500&q=80',
  },
];

export const HERO_VERTICAL_CARDS: HeroPromoCard[] = [
  {
    id: 'b2b',
    title: 'B2B & Wholesale',
    subtitle: 'Instant Bulk Quotes',
    gradient: 'from-teal-600 via-teal-700 to-emerald-900',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80',
    to: '/search?category=b2b-wholesale',
  },
  {
    id: 'repairs',
    title: 'Repairs & Home',
    subtitle: '30-Min Local Pros',
    gradient: 'from-amber-500 via-orange-600 to-rose-700',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=500&q=80',
    to: '/search?category=repairs-home-services',
  },
  {
    id: 'realestate',
    title: 'Direct Rentals',
    subtitle: 'Zero Brokerage Homes',
    gradient: 'from-indigo-600 via-violet-700 to-purple-900',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80',
    to: '/search?category=rentals-pgs',
  },
  {
    id: 'doctors',
    title: 'Doctors & Clinics',
    subtitle: 'Book Same-Day Visit',
    gradient: 'from-emerald-600 via-cyan-700 to-slate-900',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80',
    to: '/search?category=doctors-clinics',
  },
];

export const CATEGORY_GRID_TILES: CategoryTileItem[] = [
  { id: 'restaurants', label: 'Restaurants', query: 'Restaurants', group: 'food', tintClass: 'bg-orange-50 border-orange-100', categorySlug: 'restaurants' },
  { id: 'hotels', label: 'Hotels & Stays', query: 'Hotels', group: 'food', tintClass: 'bg-sky-50 border-sky-100', categorySlug: 'restaurants' },
  { id: 'beauty', label: 'Beauty & Spa', query: 'Salon', group: 'health', tintClass: 'bg-rose-50 border-rose-100', categorySlug: 'salons-spas' },
  { id: 'homedecor', label: 'Home Decor', query: 'Interior Designers', group: 'home', tintClass: 'bg-indigo-50 border-indigo-100' },
  { id: 'astro', label: 'Ask Astro', query: 'Astrologers', group: 'home', tintClass: 'bg-amber-50 border-amber-100', badge: 'Live' },
  {
    id: 'wedding',
    label: 'Wedding Planning',
    query: 'Banquet Halls',
    group: 'food',
    tintClass: 'bg-pink-50 border-pink-100',
    isPhotoCard: true,
    photoUrl:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80',
  },
  { id: 'education', label: 'Education', query: 'Coaching Classes', group: 'health', tintClass: 'bg-emerald-50 border-emerald-100' },
  { id: 'renthire', label: 'Rent & Hire', query: 'Rentals', group: 'property', tintClass: 'bg-violet-50 border-violet-100', categorySlug: 'rentals-pgs' },
  { id: 'hospitals', label: 'Hospitals', query: 'Clinics', group: 'health', tintClass: 'bg-cyan-50 border-cyan-100', categorySlug: 'doctors-clinics' },
  { id: 'contractors', label: 'Contractors', query: 'Contractors', group: 'home', tintClass: 'bg-yellow-50 border-yellow-100', categorySlug: 'repairs-home-services' },
  { id: 'pets', label: 'Pet Care', query: 'Pet Shops', group: 'home', tintClass: 'bg-orange-50 border-orange-100', categorySlug: 'retail-shops' },
  { id: 'pg', label: 'PG & Hostels', query: 'PG', group: 'property', tintClass: 'bg-blue-50 border-blue-100', categorySlug: 'rentals-pgs' },
  { id: 'realestate', label: 'Estate Agents', query: 'Real Estate', group: 'property', tintClass: 'bg-purple-50 border-purple-100', categorySlug: 'rentals-pgs' },
  { id: 'dentists', label: 'Dentists', query: 'Dentist', group: 'health', tintClass: 'bg-teal-50 border-teal-100', categorySlug: 'doctors-clinics' },
  { id: 'gym', label: 'Fitness & Gym', query: 'Gym & Fitness', group: 'health', tintClass: 'bg-lime-50 border-lime-100' },
  { id: 'loans', label: 'Loans & Finance', query: 'Home Loans', group: 'property', tintClass: 'bg-amber-50 border-amber-100' },
  { id: 'events', label: 'Event Planners', query: 'Caterers', group: 'food', tintClass: 'bg-fuchsia-50 border-fuchsia-100' },
  { id: 'driving', label: 'Driving Schools', query: 'Driving Schools', group: 'home', tintClass: 'bg-sky-50 border-sky-100' },
  { id: 'packers', label: 'Packers & Movers', query: 'Packers', group: 'property', tintClass: 'bg-indigo-50 border-indigo-100', categorySlug: 'packers-movers' },
  { id: 'courier', label: 'Express Courier', query: 'Courier', group: 'property', tintClass: 'bg-teal-50 border-teal-100', categorySlug: 'packers-movers' },
];

export const BENTO_GROUPS: BentoGroup[] = [
  {
    id: 'wedding-requisites',
    title: 'Wedding Requisites',
    items: [
      {
        label: 'Banquet Halls',
        image:
          'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=500&q=80',
        query: 'Banquet Halls',
      },
      {
        label: 'Bridal Requisite',
        image:
          'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=500&q=80',
        query: 'Bridal Makeup',
        categorySlug: 'salons-spas',
      },
      {
        label: 'Caterers',
        image:
          'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=500&q=80',
        query: 'Caterers',
        categorySlug: 'restaurants',
      },
    ],
  },
  {
    id: 'beauty-spa',
    title: 'Beauty & Spa',
    items: [
      {
        label: 'Beauty Parlours',
        image:
          'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=500&q=80',
        query: 'Beauty Parlour',
        categorySlug: 'salons-spas',
      },
      {
        label: 'Spa & Massages',
        image:
          'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=500&q=80',
        query: 'Spa',
        categorySlug: 'salons-spas',
      },
      {
        label: 'Salons',
        image:
          'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=500&q=80',
        query: 'Salon',
        categorySlug: 'salons-spas',
      },
    ],
  },
  {
    id: 'repairs-services',
    title: 'Repairs & Services',
    items: [
      {
        label: 'AC Service',
        image:
          'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=500&q=80',
        query: 'AC Repair',
        categorySlug: 'repairs-home-services',
      },
      {
        label: 'Car Service',
        image:
          'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=500&q=80',
        query: 'Car Service',
        categorySlug: 'repairs-home-services',
      },
      {
        label: 'Bike Service',
        image:
          'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=500&q=80',
        query: 'Bike Service',
        categorySlug: 'repairs-home-services',
      },
    ],
  },
  {
    id: 'daily-needs',
    title: 'Daily Needs',
    items: [
      {
        label: 'Movies',
        image:
          'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=500&q=80',
        query: 'Cinema',
      },
      {
        label: 'Grocery',
        image:
          'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80',
        query: 'Grocery',
        categorySlug: 'retail-shops',
      },
      {
        label: 'Electricians',
        image:
          'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=500&q=80',
        query: 'Electrician',
        categorySlug: 'repairs-home-services',
      },
    ],
  },
];

export const TRAVEL_BOOKING_ITEMS: {
  id: 'flight' | 'bus' | 'train' | 'hotel' | 'car';
  title: string;
  subtitle?: string;
  query: string;
}[] = [
  { id: 'flight', title: 'Flight', subtitle: 'Powered By FindHub Travel', query: 'Travel Agents' },
  { id: 'bus', title: 'Bus', subtitle: 'Affordable Rides', query: 'Bus Booking' },
  { id: 'train', title: 'Train', query: 'Train Ticket Agents' },
  { id: 'hotel', title: 'Hotel', subtitle: 'Budget-friendly Stay', query: 'Hotels' },
  { id: 'car', title: 'Car Rentals', subtitle: 'Drive Easy Anywhere', query: 'Car Rental' },
];

export const TRENDING_SEARCHES: HorizontalShowcaseCard[] = [
  {
    id: 'pg',
    title: 'Paying Guest Accommodations',
    image:
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=80',
    query: 'PG',
    categorySlug: 'rentals-pgs',
  },
  {
    id: 'ball-mill',
    title: 'Ball Mill Manufacturers',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80',
    query: 'Machinery',
    categorySlug: 'b2b-wholesale',
  },
  {
    id: 'car-rental',
    title: 'Car Rental',
    image:
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=400&q=80',
    query: 'Car Rental',
  },
  {
    id: 'water-suppliers',
    title: 'Water Suppliers',
    image:
      'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=400&q=80',
    query: 'Water Suppliers',
    categorySlug: 'retail-shops',
  },
  {
    id: 'ac-repair-trend',
    title: 'Split AC Technicians',
    image:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80',
    query: 'AC Repair',
    categorySlug: 'repairs-home-services',
  },
];

export const TOP_TOURIST_PLACES: HorizontalShowcaseCard[] = [
  {
    id: 'mumbai',
    title: 'Mumbai',
    image:
      'https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=400&q=80',
    query: 'Mumbai',
  },
  {
    id: 'pune',
    title: 'Pune',
    image:
      'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=400&q=80',
    query: 'Pune',
  },
  {
    id: 'nashik',
    title: 'Nashik',
    image:
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=400&q=80',
    query: 'Nashik',
  },
  {
    id: 'ahmedabad',
    title: 'Ahmedabad',
    image:
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=400&q=80',
    query: 'Ahmedabad',
  },
  {
    id: 'chennai',
    title: 'Chennai',
    image:
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=400&q=80',
    query: 'Chennai',
  },
];

export const POPULAR_SEARCH_CARDS: PopularSearchCard[] = [
  {
    id: 'pop-1',
    title: 'Estate Agents For Residential Rental',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=500&q=80',
    categoryId: 5,
    query: '2BHK Direct Owner',
  },
  {
    id: 'pop-2',
    title: 'Interior Designers',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=500&q=80',
    categoryId: 1,
    query: 'Interior Designers',
  },
  {
    id: 'pop-3',
    title: 'Real Estate Agents',
    image:
      'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&w=500&q=80',
    categoryId: 5,
    query: 'Real Estate Agents',
  },
  {
    id: 'pop-4',
    title: 'Caterers',
    image:
      'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=500&q=80',
    categoryId: 2,
    query: 'Caterers',
  },
  {
    id: 'pop-5',
    title: 'Car Rental',
    image:
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=500&q=80',
    categoryId: 7,
    query: 'Car Rental',
  },
  {
    id: 'pop-6',
    title: 'Packers & Movers',
    image:
      'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=500&q=80',
    categoryId: 7,
    query: 'Packers',
  },
];

export const LATEST_MOVIES: MovieReviewCard[] = [
  {
    id: 'mov-1',
    title: 'Avengers Doomsday',
    format: 'English • 2D',
    ratingPct: 92,
    poster:
      'https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'mov-2',
    title: 'Eetha (Hindi Movie)',
    format: 'Hindi • 2D',
    ratingPct: 64,
    poster:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'mov-3',
    title: 'MaatruBhumi May War Rest In Peace',
    format: 'Hindi • 2D',
    ratingPct: 100,
    poster:
      'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'mov-4',
    title: 'Ramayana',
    format: 'Hindi • 2D',
    ratingPct: 74,
    poster:
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'mov-5',
    title: 'Dune Part Three',
    format: 'English • 2D',
    ratingPct: 89,
    poster:
      'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=500&q=80',
  },
];
