/**
 * ───────────────────────────────────────────────────────────────────────────
 *  THE ELEGANCE HOTEL BY AMBIENCE — site content
 *  Every piece of text, price and photo on the website comes from this file.
 *
 *  Prices and guests per room shown on the live site come from the database
 *  (/admin → Rooms & prices); the numbers below are only used without a database.
 *
 *  NOTE: Room names, sizes and the Elegance photos below are
 *  starting placeholders (stock photography). Replace them with the real
 *  property details/photos before going live. To use your own photos, drop
 *  them into src/assets/elegance/ and import them here, e.g.
 *      import lobby from '@/assets/elegance/lobby.jpg';
 * ───────────────────────────────────────────────────────────────────────────
 */
import ambienceNight from '@/assets/ambience/ambience-night.jpg';
import ambienceReception from '@/assets/ambience/reception.jpeg';
import ambienceRoom from '@/assets/ambience/super-deluxe.jpeg';
import ambienceBanquet from '@/assets/ambience/banquet.jpeg';
import sukhna from '@/assets/nearby/Sukhnalake.jpg';
import rockGarden from '@/assets/nearby/RockGarden.jpg';
import roseGarden from '@/assets/nearby/RoseGarden.jpg';
import elante from '@/assets/nearby/ElanteMall.jpg';
import { BUSINESS, DISTANCES, GOOGLE, HERO_PHOTO } from '@/seo/site';

/** Unsplash helper – keeps photo URLs short and consistently sized. */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

/** Responsive widths for an Unsplash photo (the browser picks the smallest that fits the screen). */
export const srcSetFor = (src: string, widths = [640, 960, 1280, 1920]) =>
  src.includes('images.unsplash.com')
    ? widths.map((w) => `${src.replace(/([?&])w=\d+/, `$1w=${w}`).replace('q=80', 'q=75')} ${w}w`).join(', ')
    : undefined;

export const HOTEL = {
  name: 'The Elegance Hotel',
  byline: 'by Ambience',
  fullName: 'The Elegance Hotel by Ambience',
  tagline: 'Where every stay is composed with grace',
  email: 'theelegancehotelchd@gmail.com',
  phoneDisplay: '+91 81468 30484',
  phoneTel: '+918146830484',
  whatsapp: '918146830484',
  addressLines: [
    'NH 152, Ambala–Chandigarh Expressway',
    'near PNB Bank, Patiala Chowk',
    'Zirakpur, Punjab 140603',
  ],
  addressOneLine: BUSINESS.addressDisplay,
  checkIn: '12:00 PM',
  checkOut: '11:00 AM',
  /** GST on hotel room tariff up to ₹7,500 per night. */
  gstRate: 0.05,
};

/** Map and Google links live in src/seo/site.ts (one place for the official listing). */
export const mapsEmbedUrl = GOOGLE.embed;
export const mapsLink = GOOGLE.maps;
export const directionsLink = GOOGLE.directions;
export const whatsappLink = (text = `Hello ${HOTEL.fullName}, I'd like to enquire about a stay.`) =>
  `https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(text)}`;

/* ─────────────────────────── Imagery ─────────────────────────── */

export const IMAGES = {
  hero: [
    HERO_PHOTO,
    u('1590490360182-c33d57733427', 2400),
    u('1590381105924-c72589b9ef3f', 2400),
  ],
  intro: u('1560185007-cde436f6a4d0', 1400),
  introSecondary: u('1618773928121-c32242e63f39', 900),
  dining: u('1414235077428-338989a2e8c0', 1800),
  diningSecondary: u('1517248135467-4c7edcad34c4', 900),
  events: u('1519167758481-83f550bb49b3', 1800),
  pageRooms: u('1611892440504-42a792e24d32', 2400),
  pageGallery: u('1590381105924-c72589b9ef3f', 2400),
  pageBooking: u('1578683010236-d716f9a3f461', 2400),
  pageHotels: ambienceNight,
};

/* ─────────────────────────── Rooms ─────────────────────────── */

export interface Room {
  id: string;
  name: string;
  short: string;
  description: string;
  price: number;
  size: string;
  maxGuests: number;
  bed: string;
  view: string;
  image: string;
  gallery: string[];
  highlights: string[];
  amenities: string[];
  /** false while the live price from the database is still loading (see useLiveRooms) */
  priceKnown?: boolean;
}

export const ROOMS: Room[] = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    short: 'Quiet, considered comfort for the modern traveller.',
    description:
      'Our Deluxe Room pairs soft neutral tones with warm brass accents to create a calm retreat from the highway bustle. A plush queen bed, a dedicated work corner and a refreshing rain shower make it ideal for business trips and short city breaks alike.',
    price: 1199,
    size: '180 sq ft',
    maxGuests: 2,
    bed: 'Queen Bed',
    view: 'City View',
    image: u('1618773928121-c32242e63f39', 1400),
    gallery: [
      u('1618773928121-c32242e63f39', 1800),
      u('1631049307264-da0ec9d70304', 1800),
      u('1629140727571-9b5c6f6267b4', 1800),
      u('1540518614846-7eded433c457', 1800),
    ],
    highlights: ['Queen Bed', 'Rain Shower', 'Smart TV', 'Work Desk'],
    amenities: [
      'Air Conditioning',
      'High-Speed Wi-Fi',
      '43" Smart TV',
      'Tea & Coffee Maker',
      'Work Desk',
      'In-Room Safe',
      'Premium Toiletries',
      'Daily Housekeeping',
      'In-Room Dining',
    ],
  },
  {
    id: 'super-deluxe',
    name: 'Super Deluxe Room',
    short: 'More space, a king bed and finer finishing touches.',
    description:
      'Generously proportioned and elegantly layered, the Super Deluxe Room features a king-size bed dressed in fine linen, a seating corner for slow mornings and a refined bathroom. Thoughtful lighting and blackout drapes ensure restful nights, making it perfect for couples, families and longer stays.',
    price: 1499,
    size: '220 sq ft',
    maxGuests: 2,
    bed: 'King Bed',
    view: 'Highway View',
    image: u('1590490360182-c33d57733427', 1400),
    gallery: [
      u('1590490360182-c33d57733427', 1800),
      u('1611892440504-42a792e24d32', 1800),
      u('1566665797739-1674de7a421a', 1800),
      u('1560185007-cde436f6a4d0', 1800),
    ],
    highlights: ['King Bed', 'Seating Corner', 'Smart TV', 'Mini Fridge'],
    amenities: [
      'Air Conditioning',
      'High-Speed Wi-Fi',
      '50" Smart TV',
      'Mini Fridge',
      'Tea & Coffee Maker',
      'Seating Corner',
      'In-Room Safe',
      'Premium Toiletries',
      'Daily Housekeeping',
      'In-Room Dining',
    ],
  },
];

export const formatINR = (n: number) =>
  '₹' + Math.round(n).toLocaleString('en-IN');

/* ─────────────────────────── Amenities ─────────────────────────── */

export const AMENITIES = [
  { icon: 'Wifi', title: 'High-Speed Wi-Fi', desc: 'Complimentary, reliable internet across rooms and public spaces.' },
  { icon: 'Car', title: 'Secure Parking', desc: 'On-site parking right on the Ambala–Chandigarh Highway.' },
  { icon: 'UtensilsCrossed', title: 'In-Room Dining', desc: 'North Indian favourites and continental comforts, served to your door.' },
  { icon: 'ConciergeBell', title: '24×7 Front Desk', desc: 'A warm welcome and attentive help at any hour.' },
  { icon: 'Plane', title: 'Travel Desk', desc: 'Airport transfers, cabs and local sightseeing, arranged for you.' },
  { icon: 'Sparkles', title: 'Daily Housekeeping', desc: 'Immaculate rooms, refreshed every day with care.' },
  { icon: 'BriefcaseBusiness', title: 'Business Ready', desc: 'Work desks, fast Wi-Fi and printing support for working stays.' },
  { icon: 'ShieldCheck', title: 'Safe & Secure', desc: 'CCTV-monitored premises and electronic in-room safes.' },
] as const;

/* ─────────────────────────── The Ambience family ─────────────────────────── */

/** The Ambience Hotel (flagship / parent brand) — official website and map pin. */
export const AMBIENCE = {
  website: 'https://www.theambiencehotel.com/',
  websiteLabel: 'theambiencehotel.com',
  map: 'https://maps.app.goo.gl/4p6GnqbKE3vBLbHC7',
};

export const PARENT_BRAND = {
  name: 'The Ambience Hotels',
  short: 'Ambience',
  website: AMBIENCE.website,
  story:
    'The Ambience began in Zirakpur with a simple promise — genuine Punjabi warmth, spotless rooms and service that remembers your name. The Elegance Hotel is the next chapter of that promise: the same family, the same standards, reimagined with a more refined, contemporary spirit.',
};

export interface CollectionHotel {
  id: string;
  name: string;
  label: string;
  location: string;
  description: string;
  image?: string;
  highlights: string[];
  phoneDisplay?: string;
  phoneTel?: string;
  website?: string;
  links?: { label: string; href: string }[];
  current?: boolean;
  comingSoon?: boolean;
}

export const COLLECTION: CollectionHotel[] = [
  {
    id: 'ambience',
    name: 'The Ambience Hotel',
    label: 'The Flagship',
    location: 'Near Unicity Homes, Zirakpur, Chandigarh, Punjab 140603',
    description:
      'Where it all began. Our flagship hotel offers Super Deluxe and Deluxe rooms, an in-house restaurant and a Grand Banquet Hall for weddings, parties and corporate events.',
    image: ambienceNight,
    highlights: ['Super Deluxe & Deluxe Rooms', 'Grand Banquet Hall · 100 guests', 'In-house Restaurant'],
    phoneDisplay: '+91 82880 77631',
    phoneTel: '+918288077631',
    website: AMBIENCE.website,
    links: [
      { label: 'Visit The Ambience', href: AMBIENCE.website },
      { label: 'Get Directions', href: AMBIENCE.map },
    ],
  },
  {
    id: 'elegance',
    name: 'The Elegance Hotel',
    label: 'Newest Address',
    location: 'NH 152, Ambala–Chandigarh Expressway, Patiala Chowk, Zirakpur, Punjab 140603',
    description:
      'Our most refined property yet — elegant Deluxe and Super Deluxe rooms at Patiala Chowk, perfectly placed for Chandigarh, the airport and the hills.',
    image: u('1590381105924-c72589b9ef3f', 1400),
    highlights: ['16 Deluxe & Super Deluxe Rooms', 'Highway Location', 'Signature Ambience Service'],
    phoneDisplay: HOTEL.phoneDisplay,
    phoneTel: HOTEL.phoneTel,
    current: true,
  },
  {
    id: 'next',
    name: 'Next Destination',
    label: 'Coming Soon',
    location: 'Tricity & beyond',
    description:
      'The Ambience family is growing. New addresses are on the way — each with its own character and the same heartfelt hospitality.',
    highlights: [],
    comingSoon: true,
  },
];

export const AMBIENCE_GALLERY = [
  { src: ambienceReception, title: 'Reception' },
  { src: ambienceRoom, title: 'Super Deluxe Room' },
  { src: ambienceBanquet, title: 'Grand Banquet Hall' },
];

/* ─────────────────────────── Guest words ─────────────────────────── */
/** Reviews from guests of our flagship, The Ambience Hotel. */
export const TESTIMONIALS = [
  {
    name: 'Shreya Kapoor',
    date: 'Jan 2026',
    text: 'True to its name, the place has a beautiful ambience. The food was delicious and the stay was very comfortable. The hospitality of the staff was very impressive.',
  },
  {
    name: 'Rohit Arora',
    date: 'Dec 2025',
    text: 'The Ambience Hotel went above and beyond! Everything about our stay was flawless, from the friendly greeting at check-in to the spotless accommodation.',
  },
  {
    name: 'Dinesh Sharma',
    date: 'Oct 2025',
    text: 'The rooms are thoughtfully designed, complemented by professional hospitality and courteous staff. A lavish breakfast is served with a warm smile.',
  },
  {
    name: 'Priya Sharma',
    date: 'Dec 2025',
    text: 'Celebrated our anniversary here and it was magical. The staff arranged a beautiful surprise for us. Will definitely return!',
  },
];

/* ─────────────────────────── Location ─────────────────────────── */

/** Road distances from the hotel, measured on map data (see DISTANCES in src/seo/site.ts). */
export const NEARBY = [
  { name: 'Elante Mall', distance: '≈ 7 km by road', desc: 'Shopping, dining and cinema.', image: elante },
  { name: 'Sukhna Lake', distance: '≈ 12 km by road', desc: 'Lakeside walks and boating by the Shivaliks.', image: sukhna },
  { name: 'Rose Garden', distance: '≈ 13 km by road', desc: "Zakir Hussain Rose Garden in Sector 16.", image: roseGarden },
  { name: 'Rock Garden', distance: '≈ 15 km by road', desc: "Nek Chand's sculpture garden.", image: rockGarden },
];

/** Short list for the contact card (approximate road distances). */
export const TRAVEL_TIMES = DISTANCES.filter((d) =>
  ['Chandigarh Railway Station', 'Panchkula (Sector 5)', 'Sector 17, Chandigarh', 'Mohali (Phase 7)'].includes(d.place),
).map((d) => ({ place: d.place, time: `≈ ${d.km} km` }));

/* ─────────────────────────── Gallery ─────────────────────────── */

/**
 * Stock photography (Unsplash) until the hotel's own photos are added. Alt text says so, so the
 * images are never presented as the property itself. Replace with real photos (see docs/SEO-REPORT.md).
 */
const GALLERY_ITEMS = [
  { src: u('1590381105924-c72589b9ef3f', 1400), category: 'Interiors', title: 'Lobby Lounge' },
  { src: u('1590490360182-c33d57733427', 1400), category: 'Rooms', title: 'Super Deluxe Room' },
  { src: u('1414235077428-338989a2e8c0', 1400), category: 'Dining', title: 'The Dining Room' },
  { src: u('1566665797739-1674de7a421a', 1400), category: 'Rooms', title: 'King Bed Comfort' },
  { src: u('1517248135467-4c7edcad34c4', 1400), category: 'Dining', title: 'All-Day Café' },
  { src: u('1618773928121-c32242e63f39', 1400), category: 'Rooms', title: 'Deluxe Room' },
  { src: u('1519167758481-83f550bb49b3', 1400), category: 'Events', title: 'Celebrations' },
  { src: u('1560185007-cde436f6a4d0', 1400), category: 'Interiors', title: 'Seating Corner' },
  { src: u('1611892440504-42a792e24d32', 1400), category: 'Rooms', title: 'Warm Evenings' },
  { src: u('1595576508898-0ad5c879a061', 1400), category: 'Rooms', title: 'Twin Comfort' },
  { src: u('1631049307264-da0ec9d70304', 1400), category: 'Rooms', title: 'Bright Mornings' },
  { src: u('1629140727571-9b5c6f6267b4', 1400), category: 'Rooms', title: 'Quiet Corners' },
];

export const GALLERY = GALLERY_ITEMS.map((g) => ({ ...g, alt: `Representative photo: ${g.title.toLowerCase()}` }));
