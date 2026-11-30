/**
 * ───────────────────────────────────────────────────────────────────────────
 *  SEO source of truth for The Elegance Hotel website.
 *
 *  Used in two places:
 *   • in the browser (src/seo/useSeo.ts) to set the title, description, canonical link and
 *     structured data when a visitor moves between pages;
 *   • at build time (scripts/prerender-seo.mjs, run by Node directly) to write each page's
 *     HTML <head>, sitemap.xml and robots.txt.
 *  So keep this file free of imports (Node runs it as plain TypeScript).
 *
 *  Business details: name, phone and coordinates come from the owner's Google Business
 *  Profile. Items marked VERIFY are flagged for the owner to confirm (see docs/SEO-REPORT.md).
 * ───────────────────────────────────────────────────────────────────────────
 */

/** Preferred address of the site (the bare domain redirects here on Vercel). */
export const SITE_URL = 'https://www.theelegancehotel.com';

export const BUSINESS = {
  /** Official Google Business Profile name. Don't add keywords to it. */
  name: 'The Elegance Hotel',
  /** Website branding */
  brandName: 'The Elegance Hotel by Ambience',
  parentBrand: 'The Ambience Hotels',
  telephone: '+91-81468-30484',
  phoneDisplay: '+91 81468 30484',
  phoneTel: '+918146830484',
  whatsapp: '918146830484',
  email: 'theelegancehotelchd@gmail.com',
  /** As given for the Google Business Profile. VERIFY against the profile before relying on it. */
  address: {
    streetAddress: 'NH 152, Ambala–Chandigarh Expressway, near PNB Bank, Utrathiya',
    addressLocality: 'Zirakpur',
    addressRegion: 'Punjab',
    postalCode: '140603',
    addressCountry: 'IN',
  },
  /** One line for display. "Patiala Chowk" is the well-known junction about 200 m from the pin. */
  addressDisplay: 'NH 152, Ambala–Chandigarh Expressway, near PNB Bank, Patiala Chowk, Zirakpur, Punjab 140603',
  geo: { latitude: 30.6535961, longitude: 76.8211148 },
  checkinTime: '12:00',
  checkoutTime: '11:00',
  numberOfRooms: 16,
  roomTypes: [
    { id: 'deluxe', name: 'Deluxe Room', count: 13 },
    { id: 'super-deluxe', name: 'Super Deluxe Room', count: 3 },
  ],
} as const;

/** Official Google links (from the owner). */
export const GOOGLE = {
  placeId: 'ChIJnfQnR0nrDzkRXDr-KW28Zwk',
  /** "View our Google profile" (Knowledge panel, kgmid /g/11z_j121xv) */
  profile: 'https://share.google/Cf91ZW750XD455btB',
  /** Official Maps listing */
  maps: 'https://www.google.com/maps/place/The+Elegance+Hotel/@30.6535961,76.8185399,17z/data=!4m20!1m10!3m9!1s0x390feb494727f49d:0x967bc6d29fe3a5c!2sThe+Elegance+Hotel!5m2!4m1!1i2!8m2!3d30.6535961!4d76.8211148!16s%2Fg%2F11z_j121xv!3m8!1s0x390feb494727f49d:0x967bc6d29fe3a5c!5m2!4m1!1i2!8m2!3d30.6535961!4d76.8211148!16s%2Fg%2F11z_j121xv',
  /** Turn-by-turn directions to the exact listing */
  directions: 'https://www.google.com/maps/dir/?api=1&destination=The+Elegance+Hotel%2C+Zirakpur&destination_place_id=ChIJnfQnR0nrDzkRXDr-KW28Zwk',
  /** Read existing Google reviews */
  readReviews: 'https://search.google.com/local/reviews?placeid=ChIJnfQnR0nrDzkRXDr-KW28Zwk',
  /** Write a Google review (official short link) */
  writeReview: 'https://g.page/r/CVw6_iltvGcJEBM/review',
  /**
   * Map embed (no API key needed). For the exact Business listing card, replace this with the
   * iframe "src" from Google Maps → the hotel → Share → Embed a map.
   */
  embed: 'https://www.google.com/maps?q=The+Elegance+Hotel@30.6535961,76.8211148&z=16&output=embed',
};

export const CONTACT_LINKS = {
  tel: `tel:${BUSINESS.phoneTel}`,
  whatsapp: `https://wa.me/${BUSINESS.whatsapp}`,
  email: `mailto:${BUSINESS.email}`,
};

/**
 * Road distances from the hotel's map pin, measured on OpenStreetMap road data (OSRM router),
 * 30 Nov 2026. Shown as approximate kilometres; drive times vary with traffic so none are given.
 */
export const DISTANCES = [
  { place: 'Patiala Chowk, Zirakpur', km: '0.2' },
  { place: 'Elante Mall, Chandigarh', km: '7' },
  { place: 'Chandigarh Railway Station', km: '8' },
  { place: 'Panchkula (Sector 5)', km: '9' },
  { place: 'Sukhna Lake', km: '12' },
  { place: 'Sector 17, Chandigarh', km: '12' },
  { place: 'Rose Garden, Chandigarh', km: '13' },
  { place: 'Rock Garden, Chandigarh', km: '15' },
  { place: 'Mohali (Phase 7)', km: '19' },
] as const;

// ───────────────────────────── Pages ─────────────────────────────

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  /** Breadcrumb label (home is implied) */
  crumb?: string;
  /** Keep out of search results and the sitemap */
  noindex?: boolean;
  /** Social share image (absolute URL); defaults to the brand image */
  image?: string;
  /** Sitemap hints */
  changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority?: number;
}

export const DEFAULT_IMAGE = `${SITE_URL}/og-logo.jpg`;
export const LOGO_IMAGE = `${SITE_URL}/apple-touch-icon.png`;

export const PAGES: PageSeo[] = [
  {
    path: '/',
    title: 'The Elegance Hotel Zirakpur | Hotel Near Chandigarh',
    description:
      'The Elegance Hotel by Ambience in Zirakpur, Punjab: Deluxe and Super Deluxe rooms on the Ambala–Chandigarh Expressway near Patiala Chowk, minutes from Chandigarh and the Tricity. Book direct.',
    changefreq: 'weekly',
    priority: 1,
  },
  {
    path: '/rooms',
    title: 'Rooms in Zirakpur | Deluxe & Super Deluxe | The Elegance Hotel',
    description:
      'Choose from 13 Deluxe and 3 Super Deluxe rooms at The Elegance Hotel, Zirakpur. See room features and live prices, then book direct with the hotel.',
    crumb: 'Rooms',
    changefreq: 'weekly',
    priority: 0.9,
  },
  {
    path: '/rooms/deluxe',
    title: 'Deluxe Room | The Elegance Hotel, Zirakpur',
    description:
      'The Deluxe Room at The Elegance Hotel, Zirakpur: a calm, well-appointed room with Wi-Fi, smart TV and daily housekeeping. Check live prices and book direct.',
    crumb: 'Deluxe Room',
    priority: 0.8,
  },
  {
    path: '/rooms/super-deluxe',
    title: 'Super Deluxe Room | The Elegance Hotel, Zirakpur',
    description:
      'The Super Deluxe Room at The Elegance Hotel, Zirakpur: more space and a king bed for couples, families and longer stays. Check live prices and book direct.',
    crumb: 'Super Deluxe Room',
    priority: 0.8,
  },
  {
    path: '/book',
    title: 'Book a Room in Zirakpur | The Elegance Hotel',
    description:
      'Book your room at The Elegance Hotel, Zirakpur directly with the hotel. Pick dates and a room, see the price with GST, and get a confirmation from our team.',
    crumb: 'Book Your Stay',
    priority: 0.9,
  },
  {
    path: '/location',
    title: 'Location & Directions | The Elegance Hotel, Zirakpur',
    description:
      'How to reach The Elegance Hotel on NH 152, Ambala–Chandigarh Expressway near Patiala Chowk, Zirakpur: map, directions and road distances to Chandigarh, Panchkula and Mohali.',
    crumb: 'Location',
    priority: 0.8,
  },
  {
    path: '/about-us',
    title: 'About Us | The Elegance Hotel by Ambience, Zirakpur',
    description:
      'The Elegance Hotel is a 16-room hotel in Zirakpur from The Ambience Hotels family: warm hospitality, comfortable rooms and easy access to the Chandigarh Tricity.',
    crumb: 'About Us',
    priority: 0.7,
  },
  {
    path: '/contact',
    title: 'Contact The Elegance Hotel, Zirakpur | Phone, WhatsApp & Map',
    description:
      'Call +91 81468 30484, WhatsApp or email The Elegance Hotel in Zirakpur. Find our address, Google Maps directions and send an enquiry.',
    crumb: 'Contact',
    priority: 0.8,
  },
  {
    path: '/gallery',
    title: 'Gallery | The Elegance Hotel, Zirakpur',
    description: 'Photos of rooms, interiors and dining at The Elegance Hotel by Ambience in Zirakpur.',
    crumb: 'Gallery',
    priority: 0.6,
  },
  {
    path: '/our-hotels',
    title: 'Our Hotels | The Ambience Hotels Family',
    description:
      'The Elegance Hotel is part of The Ambience Hotels family in Zirakpur, alongside the flagship The Ambience Hotel. Meet the family and find each property.',
    crumb: 'Our Hotels',
    priority: 0.5,
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | The Elegance Hotel',
    description: 'How The Elegance Hotel collects, uses and protects your personal data, and your rights.',
    crumb: 'Privacy Policy',
    changefreq: 'yearly',
    priority: 0.2,
  },
  {
    path: '/terms',
    title: 'Terms of Stay | The Elegance Hotel',
    description: 'Booking, check-in, ID and stay terms for The Elegance Hotel, Zirakpur.',
    crumb: 'Terms of Stay',
    changefreq: 'yearly',
    priority: 0.2,
  },
  {
    path: '/cancellation-policy',
    title: 'Cancellation & Refund Policy | The Elegance Hotel',
    description: 'How cancellations, changes and refunds work for rooms at The Elegance Hotel, Zirakpur.',
    crumb: 'Cancellation & Refunds',
    changefreq: 'yearly',
    priority: 0.2,
  },
  // Not for search results
  { path: '/signin', title: 'Sign in | The Elegance Hotel', description: 'Guest sign-in.', noindex: true },
  { path: '/account', title: 'My Account | The Elegance Hotel', description: 'Your bookings.', noindex: true },
  { path: '/admin', title: 'Team Dashboard | The Elegance Hotel', description: 'Staff only.', noindex: true },
];

export const NOT_FOUND: PageSeo = {
  path: '/404',
  title: 'Page Not Found | The Elegance Hotel',
  description: 'This page does not exist.',
  noindex: true,
};

/** Settings for a path (admin sub-pages share the admin entry). */
export function pageFor(path: string): PageSeo {
  const clean = path.replace(/\/+$/, '') || '/';
  if (clean.startsWith('/admin')) return PAGES.find((p) => p.path === '/admin')!;
  return PAGES.find((p) => p.path === clean) ?? NOT_FOUND;
}

export const canonicalFor = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`;

// ─────────────────────── Structured data (JSON-LD) ───────────────────────

const ID = {
  hotel: `${SITE_URL}/#hotel`,
  website: `${SITE_URL}/#website`,
  brand: `${SITE_URL}/#brand`,
};

/** The hotel itself: one physical place, the same on every page. */
export function hotelSchema() {
  return {
    '@type': 'Hotel',
    '@id': ID.hotel,
    name: BUSINESS.name,
    alternateName: BUSINESS.brandName,
    url: `${SITE_URL}/`,
    description:
      'A 16-room hotel on the Ambala–Chandigarh Expressway (NH 152) near Patiala Chowk, Zirakpur, with Deluxe and Super Deluxe rooms, a short drive from Chandigarh, Panchkula and Mohali.',
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    image: [DEFAULT_IMAGE],
    logo: LOGO_IMAGE,
    address: { '@type': 'PostalAddress', ...BUSINESS.address },
    geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.geo.latitude, longitude: BUSINESS.geo.longitude },
    hasMap: GOOGLE.maps,
    sameAs: [GOOGLE.profile, GOOGLE.maps],
    checkinTime: BUSINESS.checkinTime,
    checkoutTime: BUSINESS.checkoutTime,
    numberOfRooms: BUSINESS.numberOfRooms,
    currenciesAccepted: 'INR',
    brand: { '@type': 'Brand', '@id': ID.brand, name: BUSINESS.parentBrand },
    containsPlace: BUSINESS.roomTypes.map((r) => ({
      '@type': 'HotelRoom',
      name: r.name,
      url: `${SITE_URL}/rooms/${r.id}`,
    })),
    potentialAction: {
      '@type': 'ReserveAction',
      target: `${SITE_URL}/book`,
      name: 'Book a room',
    },
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': ID.website,
    url: `${SITE_URL}/`,
    name: BUSINESS.brandName,
    inLanguage: 'en-IN',
    publisher: { '@id': ID.hotel },
  };
}

/** Full JSON-LD graph for one page: hotel, website, this page and its breadcrumb trail. */
export function schemaGraph(page: PageSeo) {
  const url = canonicalFor(page.path);
  const crumbs: { name: string; url: string }[] = [{ name: 'Home', url: `${SITE_URL}/` }];
  if (page.path.startsWith('/rooms/')) crumbs.push({ name: 'Rooms', url: `${SITE_URL}/rooms` });
  if (page.crumb) crumbs.push({ name: page.crumb, url });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      hotelSchema(),
      websiteSchema(),
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': ID.website },
        about: { '@id': ID.hotel },
        primaryImageOfPage: { '@type': 'ImageObject', url: page.image ?? DEFAULT_IMAGE },
        ...(crumbs.length > 1 ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
      },
      ...(crumbs.length > 1
        ? [
            {
              '@type': 'BreadcrumbList',
              '@id': `${url}#breadcrumb`,
              itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
            },
          ]
        : []),
      // The FAQ is shown on the home page only
      ...(page.path === '/' ? [faqSchema()] : []),
    ],
  };
}

// ───────────────────────────── FAQ ─────────────────────────────
// Answers use only facts from this website and the owner's Google Business Profile details.
// Shown on the home page (visible accordion) and described in FAQPage markup.

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Where is The Elegance Hotel located?',
    a: `On NH 152, the Ambala–Chandigarh Expressway, near PNB Bank at Patiala Chowk in Zirakpur, Punjab 140603. The hotel is about 8 km by road from Chandigarh Railway Station and about 9 km from Panchkula.`,
  },
  {
    q: 'How can I book a room at The Elegance Hotel?',
    a: `Book directly on this website: choose your dates and room on the booking page and our team confirms your stay by phone or WhatsApp. You can also call ${BUSINESS.phoneDisplay} or message us on WhatsApp.`,
  },
  {
    q: 'How can I contact the hotel?',
    a: `Call or WhatsApp ${BUSINESS.phoneDisplay}, email ${BUSINESS.email}, or send a message through the enquiry form on our contact page.`,
  },
  {
    q: 'Does the hotel provide parking?',
    a: 'Yes. Guests have on-site parking at the hotel on the Ambala–Chandigarh Expressway.',
  },
  {
    q: 'What room categories are available?',
    a: 'Two categories: 13 Deluxe Rooms and 3 Super Deluxe Rooms, 16 rooms in all. Each room is for up to 2 guests. Check-in is from 12:00 PM and check-out is by 11:00 AM.',
  },
  {
    q: 'How can I reach the hotel from Chandigarh?',
    a: 'Drive towards Zirakpur on the Chandigarh–Zirakpur road and continue to Patiala Chowk on the Ambala–Chandigarh Expressway (NH 152). Elante Mall is about 7 km away and Sector 17 about 12 km by road. Use the Get Directions button for live route guidance.',
  },
  {
    q: 'Is the hotel suitable for business travellers?',
    a: 'Yes. Rooms have a work desk and high-speed Wi-Fi, and the highway location gives quick road access to Chandigarh, Mohali and Panchkula. For corporate stays, choose "Corporate stay" in the enquiry form.',
  },
  {
    q: 'How can I find the hotel on Google Maps?',
    a: 'Search for "The Elegance Hotel" in Google Maps, or use the View on Google Maps and Get Directions buttons on this website to open our official listing.',
  },
];

export function faqSchema() {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** First hero photo on the home page (preloaded at build time for a faster first paint). */
export const HERO_PHOTO = 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=2400';
export const HERO_WIDTHS = [640, 960, 1280, 1920, 2400];
export const heroSrcSet = () =>
  HERO_WIDTHS.map((w) => `${HERO_PHOTO.replace('w=2400', `w=${w}`).replace('q=80', 'q=75')} ${w}w`).join(', ');
