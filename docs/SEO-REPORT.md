# The Elegance Hotel: SEO, Local SEO and Google Business Profile report

Site: https://www.theelegancehotel.com (the bare domain redirects here)
Work completed: 30 November 2026

This file covers what was changed on the website, what was measured, and what the owner still has to do in
Google's own tools. Nothing here guarantees rankings: these changes help Google understand and trust the site.

---

## 1. What changed on the website

### Technical SEO
| Item | Before | Now |
|---|---|---|
| Page titles | One generic title, changed by JavaScript | A unique title on every page, already in each page's HTML |
| Meta descriptions | One for the whole site | A unique one per page |
| Canonical links | None | Every public page points to its `https://www.theelegancehotel.com/...` address |
| robots.txt | Missing | `/robots.txt`: everything allowed except `/admin`; links to the sitemap |
| sitemap.xml | Missing | `/sitemap.xml`: the 13 public pages (no sign-in, account or admin pages) |
| Unknown URLs | Returned the home page with "200 OK" (a "soft 404") | Return a real 404 page, marked noindex |
| Private pages | Indexable | `/signin`, `/account` and `/admin` are marked `noindex` |
| H1 headings | Home had two (one hidden in the intro animation) | Exactly one H1 on every page |
| Structured data | One basic Hotel block with an outdated address | Full JSON-LD graph on every page (section 4) |
| Clean URLs | `/rooms` and `/rooms.html` both possible | Clean URLs only; trailing slashes redirect |

How it works: `src/seo/site.ts` is the single source of truth (business details, Google links, every page's title
and description, structured data, FAQ). After `vite build`, `scripts/prerender-seo.mjs` writes each page's own
HTML file with its head already filled in, plus `sitemap.xml` and `404.html`. In the browser, `src/seo/useSeo.ts`
keeps the head correct as visitors move between pages.

### Pages
| URL | Status | Purpose |
|---|---|---|
| `/` | Updated | Brand and general hotel searches in Zirakpur |
| `/rooms`, `/rooms/deluxe`, `/rooms/super-deluxe` | Updated | Room categories, live prices, booking |
| `/location` | **New** | Address, map, directions, routes, measured road distances |
| `/about-us` | **New** | Who the hotel is, facts at a glance, services |
| `/contact` | **New** | Phone, WhatsApp, email, map, directions, enquiry form |
| `/book`, `/gallery`, `/our-hotels`, policies | Updated | Titles, descriptions, canonicals |

**Not created on purpose:** `/hotel-near-chandigarh` and `/hotel-in-zirakpur`. With one property, these would repeat the
home and location pages with different keywords. Google treats that as "doorway pages", which can hurt the whole
site. The home page already targets "hotel in Zirakpur" and "hotel near Chandigarh", and `/location` covers getting
here from Chandigarh in detail.

### Home page
- One H1: **"The Elegance Hotel by Ambience, Zirakpur"** (same design: the large "The Elegance Hotel" with "by Ambience, Zirakpur" underneath).
- Section order now follows the brief: hero, introduction, rooms, comforts, dining, photos, the Ambience family, location, guest words, Google reviews, FAQ, final booking call-to-action, footer.
- New **"Stay Connected to Chandigarh and Zirakpur"** section with the map, Get Directions, and measured distances.
- New **"Your Experience Matters"** section: Share Your Experience (Google review form), Read Google Reviews, View Our Google Profile.
- New **FAQ** with the 8 questions from the brief, as tap-to-open items. The answers are ordinary page text (no hidden content).
- The enquiry form moved to `/contact`; the home page links to it. Old `/#contact` links still land on the location section.

### Navigation and links
- Top menu: Rooms, Dining, About, Location, Gallery, Contact (+ Book Your Stay).
- Footer: Home, Rooms, About Us, Location, Contact, Gallery, Our Hotels, Book a Stay; email; View Our Google Profile; Write a review.
- Every link that leaves the site opens in a new tab with `rel="noopener noreferrer"`.

### Google Business Profile links (where they appear)
| Link | Where |
|---|---|
| View Our Google Profile (`share.google/Cf91ZW750XD455btB`) | Home review section, About Us, Contact, footer |
| Share Your Experience (`g.page/r/CVw6_iltvGcJEBM/review`) | Home review section, About Us, Contact, footer ("Write a review") |
| Read Google Reviews (place ID link) | Home review section, About Us, Contact |
| Get Directions (Google Maps directions to place ID `ChIJnfQnR0nrDzkRXDr-KW28Zwk`) | Home location section, Location (twice), Contact (card + map card), footer icon |
| View on Google Maps (official listing URL) | Map card on Home, Location, Contact; footer address |
| Embedded map | Home, Location, Contact |
| Call `tel:+918146830484` | Navbar, mobile bar, map card, Contact, Rooms, footer |
| WhatsApp `wa.me/918146830484` | Mobile bar, floating button, map card, Contact, footer |

### Images
- Logos converted to WebP: intro logo 382 KB → 96 KB, crest 55 KB → 15 KB, with width and height set.
- Photos now come in several sizes (`srcset`/`sizes`): phones download about a quarter of the old hero file.
- The first hero photo is preloaded with high priority; everything below the fold loads lazily.
- **Alt text is honest.** The room, gallery and hero photos are Unsplash stock images, not the hotel. Their alt text
  now says "representative photo", and the Gallery page says photos are representative. Real photos of
  The Ambience Hotel are labelled as The Ambience Hotel.

### Speed
- Pages other than Home load on demand (the admin dashboard is no longer in the visitors' download).
- The brand intro plays once per visit and only when the visit starts on the home page. It is also shorter (1.3 s instead of 1.7 s).
- Early connections to the image server and database.

### Analytics (ready, off until you give the ID)
- Google Analytics 4 loads **only** if `VITE_GA4_ID` is set to your real `G-…` ID in Vercel, and only after the visitor taps Accept on a small cookie banner.
- Conversion events (no names, phones or messages are sent): `phone_click`, `whatsapp_click`, `booking_click`,
  `booking_request`, `generate_lead` (enquiry sent), `directions_click`, `maps_click`, `review_click`,
  `read_reviews_click`, `google_profile_click`, `email_click`.

---

## 2. Titles and descriptions

| Page | Title | Description |
|---|---|---|
| `/` | The Elegance Hotel Zirakpur \| Hotel Near Chandigarh | The Elegance Hotel by Ambience in Zirakpur, Punjab: Deluxe and Super Deluxe rooms on the Ambala–Chandigarh Expressway near Patiala Chowk, minutes from Chandigarh and the Tricity. Book direct. |
| `/rooms` | Rooms in Zirakpur \| Deluxe & Super Deluxe \| The Elegance Hotel | Choose from 13 Deluxe and 3 Super Deluxe rooms at The Elegance Hotel, Zirakpur. See room features and live prices, then book direct with the hotel. |
| `/rooms/deluxe` | Deluxe Room \| The Elegance Hotel, Zirakpur | The Deluxe Room at The Elegance Hotel, Zirakpur: a calm, well-appointed room with Wi-Fi, smart TV and daily housekeeping. Check live prices and book direct. |
| `/rooms/super-deluxe` | Super Deluxe Room \| The Elegance Hotel, Zirakpur | The Super Deluxe Room at The Elegance Hotel, Zirakpur: more space and a king bed for couples, families and longer stays. Check live prices and book direct. |
| `/book` | Book a Room in Zirakpur \| The Elegance Hotel | Book your room at The Elegance Hotel, Zirakpur directly with the hotel. Pick dates and a room, see the price with GST, and get a confirmation from our team. |
| `/location` | Location & Directions \| The Elegance Hotel, Zirakpur | How to reach The Elegance Hotel on NH 152, Ambala–Chandigarh Expressway near Patiala Chowk, Zirakpur: map, directions and road distances to Chandigarh, Panchkula and Mohali. |
| `/about-us` | About Us \| The Elegance Hotel by Ambience, Zirakpur | The Elegance Hotel is a 16-room hotel in Zirakpur from The Ambience Hotels family: warm hospitality, comfortable rooms and easy access to the Chandigarh Tricity. |
| `/contact` | Contact The Elegance Hotel, Zirakpur \| Phone, WhatsApp & Map | Call +91 81468 30484, WhatsApp or email The Elegance Hotel in Zirakpur. Find our address, Google Maps directions and send an enquiry. |
| `/gallery` | Gallery \| The Elegance Hotel, Zirakpur | Photos of rooms, interiors and dining at The Elegance Hotel by Ambience in Zirakpur. |
| `/our-hotels` | Our Hotels \| The Ambience Hotels Family | The Elegance Hotel is part of The Ambience Hotels family in Zirakpur, alongside the flagship The Ambience Hotel. |
| `/privacy`, `/terms`, `/cancellation-policy` | Privacy Policy / Terms of Stay / Cancellation & Refund Policy \| The Elegance Hotel | Short, page-specific descriptions |

The home description differs slightly from the suggested one: it names the two real room categories and the
location instead of general "hotel amenities". To change any title or description, edit `PAGES` in `src/seo/site.ts`.

## 3. Keyword map (one main intent per page, no repetition)

| Page | Main searches it serves |
|---|---|
| `/` | The Elegance Hotel; The Elegance Hotel Zirakpur; hotel in Zirakpur; hotel near Chandigarh; hotel on Ambala Chandigarh Highway |
| `/rooms` + room pages | rooms in Zirakpur; deluxe room Zirakpur; hotel rooms near Chandigarh; family/couple stay Zirakpur |
| `/book` | book hotel room in Zirakpur; hotel booking Zirakpur |
| `/location` | The Elegance Hotel location/directions; hotel near Patiala Chowk; hotel near Chandigarh railway station; Zirakpur to Chandigarh distance |
| `/about-us` | The Elegance Hotel by Ambience; Ambience hotels Zirakpur |
| `/contact` | The Elegance Hotel phone number / contact / WhatsApp |
| `/our-hotels` | The Ambience Hotels; The Ambience Hotel Zirakpur |

## 4. Structured data

Every public page carries one JSON-LD graph: **Hotel** (`https://www.theelegancehotel.com/#hotel`), **WebSite**
(`/#website`), **WebPage** (`<page>#webpage`) and, on inner pages, **BreadcrumbList**. The home page also has
**FAQPage** for the visible FAQ. The Hotel is the business (a Hotel is a kind of LocalBusiness and Organization), so
no separate Organization block was added to avoid two competing identities.

Included: name, alternate name, URL, description, phone, email, image, logo, address, coordinates, hasMap (official
Maps URL), sameAs (Google profile and Maps), check-in/check-out times, number of rooms, room types, brand, booking action.

**Deliberately not included:** star rating, AggregateRating or Review. Google does not show stars for a business's
own reviews about itself, and copying the Google rating would break Google's rules.

Home page graph (Hotel part):

```json
{
  "@type": "Hotel",
  "@id": "https://www.theelegancehotel.com/#hotel",
  "name": "The Elegance Hotel",
  "alternateName": "The Elegance Hotel by Ambience",
  "url": "https://www.theelegancehotel.com/",
  "telephone": "+91-81468-30484",
  "email": "theelegancehotelchd@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "NH 152, Ambala–Chandigarh Expressway, near PNB Bank, Utrathiya",
    "addressLocality": "Zirakpur",
    "addressRegion": "Punjab",
    "postalCode": "140603",
    "addressCountry": "IN"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 30.6535961, "longitude": 76.8211148 },
  "hasMap": "https://www.google.com/maps/place/The+Elegance+Hotel/@30.6535961,76.8185399,17z/data=…",
  "sameAs": ["https://share.google/Cf91ZW750XD455btB", "https://www.google.com/maps/place/The+Elegance+Hotel/…"],
  "checkinTime": "12:00",
  "checkoutTime": "11:00",
  "numberOfRooms": 16,
  "brand": { "@type": "Brand", "name": "The Ambience Hotels" },
  "containsPlace": [
    { "@type": "HotelRoom", "name": "Deluxe Room", "url": "https://www.theelegancehotel.com/rooms/deluxe" },
    { "@type": "HotelRoom", "name": "Super Deluxe Room", "url": "https://www.theelegancehotel.com/rooms/super-deluxe" }
  ],
  "potentialAction": { "@type": "ReserveAction", "target": "https://www.theelegancehotel.com/book" }
}
```

Check it yourself: https://search.google.com/test/rich-results and https://validator.schema.org (paste the page URL).

## 5. Distances (measured, not guessed)

Road distances from the hotel's map pin (30.6535961, 76.8211148), measured on OpenStreetMap road data with the OSRM
router on 30 Nov 2026 and rounded: Patiala Chowk 0.2 km · Elante Mall 7 km · Chandigarh Railway Station 8 km ·
Panchkula Sector 5 9 km · Sukhna Lake 12 km · Sector 17 12 km · Rose Garden 13 km · Rock Garden 15 km · Mohali Phase 7 19 km.

Removed because they could not be verified: "≈20 min to the airport", the old drive times, and the older,
longer km figures (for example Elante "10 km" is really about 7 km). The airport has no exact figure on the site:
map data has two different terminal points, so the site says "a short drive" and links to live directions.
If you know the usual drive time from the airport terminal, tell me and I'll add it.

## 6. Speed: Lighthouse lab results (home page)

Lab tests (Lighthouse 12, run from this computer against the live site). These are simulations, not real visitor
data. Real-user Core Web Vitals appear in Search Console → Core Web Vitals once Google has enough visits
(often weeks for a new site).

| Test | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS | FCP |
|---|---|---|---|---|---|---|---|---|
| **Mobile, before** | 35 | 95 | 100 | 92 | 9.4 s | 1,110 ms | 0 | 4.3 s |
| **Mobile, after** (2 runs) | 37 / 44 | 96 | 100 | **100** | 5.8 s / 5.5 s | 1,500 / 1,000 ms | 0 | 4.3 s / 3.8 s |
| **Desktop, before** | 83 | 95 | 100 | 92 | 1.9 s | 150 ms | 0 | 0.9 s |
| **Desktop, after** (2 runs) | **93 / 91** | 96 | 100 | **100** | 1.3 s | 40 / 110 ms | 0 | 0.9 s |

Desktop and SEO are now in good shape. **Mobile is still below Google's targets** (LCP should be 2.5 s or less). Most
of the remaining time is spent downloading and running the website's JavaScript on a slow simulated phone: the site
is drawn entirely in the browser, so nothing appears until that code has run. Lab scores also vary by several points
between runs (see the two mobile runs).

The next real step for mobile is to send the home page's visible content as ready-made HTML (pre-rendering the page
body, not only the head) and to load the database code only when it is needed. That is a larger change to how the site
is built, so it was left as a separate, planned piece of work rather than rushed in with the SEO changes.

---

## 7. Please confirm (flagged, not invented)

1. **Exact address.** Your Google profile wording is "NH 152, Ambala–Chandigarh Expressway, near PNB Bank, Mohali,
   Utrathiya, Zirakpur, Punjab 140603". The website shows "…near PNB Bank, Patiala Chowk, Zirakpur, Punjab 140603"
   (Patiala Chowk is the junction about 200 m from your pin, and what guests know). The structured data uses the
   profile wording. If the profile shows something different, tell me the exact text and I'll match it everywhere.
2. **Photos.** All room, hero and gallery photos are stock images. This is the single biggest improvement left
   (see the checklist below).
3. **Facilities stated on the site** that came from the earlier site copy and that I could not check: on-site
   parking, 24×7 front desk, travel desk/airport transfers, CCTV, in-room safes, room sizes (180 / 220 sq ft), TV sizes,
   room views, breakfast and in-room dining. The FAQ says "Yes" to parking based on the existing site. Please tell me
   anything that isn't accurate.
4. **Guest quotes** on the home page are from guests of The Ambience Hotel and are labelled that way. Replace them
   with Elegance reviews (with permission) once you have some.
5. **Map embed.** The map uses Google's key-free embed centred on your coordinates. For the exact listing card in
   the map, open Google Maps → The Elegance Hotel → Share → Embed a map, copy the `src="…"` address and send it to me
   (it goes in `GOOGLE.embed` in `src/seo/site.ts`).

---

## 8. Google Search Console (done 5 Dec 2026)

- [x] Domain property `theelegancehotel.com` added and verified with a TXT record at Hostinger (where the
      domain's DNS is managed; the site itself is hosted on Vercel).
- [x] Sitemap `https://www.theelegancehotel.com/sitemap.xml` submitted: read successfully, 13 pages found.
- [x] Home page inspected (already indexed, HTTPS OK) and re-indexing requested, so Google picks up the new
      crest icon. Google updates the icon in results on its own schedule, usually within days to a couple of weeks.
- [ ] Optional: **URL inspection** → **Request indexing** for `/rooms`, `/location`, `/contact`, `/about-us`.
- [ ] After a week, check **Pages** (indexing), **Enhancements** (structured data) and **Core Web Vitals**.

Submitting a sitemap helps Google find pages; it does not guarantee they are indexed or ranked.

## 9. Owner checklist: Google Analytics 4 (about 10 minutes)

1. https://analytics.google.com → Admin → Create property "The Elegance Hotel" (India, INR, time zone Asia/Kolkata).
2. Add a **Web** data stream for `https://www.theelegancehotel.com`. Copy the Measurement ID (`G-XXXXXXXXXX`).
3. Send me the ID. I'll add it to Vercel as `VITE_GA4_ID` and redeploy (it is not a secret).
4. In GA4 → Admin → Events, mark `booking_request`, `generate_lead`, `phone_click` and `whatsapp_click` as **key events**.

## 10. Owner checklist: Google Business Profile

Do these in https://business.google.com (the website cannot change your profile):

- [ ] **Name** exactly "The Elegance Hotel" (no keywords added; adding them breaks Google's rules).
- [ ] **Primary category: Hotel.** Don't add unrelated categories.
- [ ] **Address** matches the website word for word (see item 7.1). Pin on the building entrance.
- [ ] **Phone** +91 81468 30484. **Website** `https://www.theelegancehotel.com/`.
- [ ] **Hotel details:** check-in 12:00 PM, check-out 11:00 AM; tick only amenities you really offer (Wi-Fi, parking, room service, etc.).
- [ ] **Photos (most important):** at least 20 real photos: entrance and signage (helps guests find you from the road), reception, each room type, bathroom, any dining area. Add new photos monthly.
- [ ] **Description** (750 characters max), for example: "The Elegance Hotel by Ambience is a 16-room hotel on NH 152, the Ambala–Chandigarh Expressway, near Patiala Chowk in Zirakpur. Choose from Deluxe and Super Deluxe rooms, a short drive from Chandigarh, Mohali and Panchkula. Part of The Ambience Hotels family. Book direct on our website or call +91 81468 30484."
- [ ] **Booking link:** `https://www.theelegancehotel.com/book`.
- [ ] **Reviews:** ask every departing guest (a QR code at reception for `https://g.page/r/CVw6_iltvGcJEBM/review`; send the link on WhatsApp after check-out). Never offer discounts or gifts for reviews, never write your own, and don't ask only happy guests.
- [ ] **Reply to every review** within 48 hours, good or bad, politely and without personal details.
- [ ] **Posts:** one update or offer a week or two.
- [ ] **Q&A:** add the common questions from the website FAQ with your own answers.

## 11. Owner checklist: photos for the website

Send real photos (phone photos in good daylight are fine; landscape, at least 2000 px wide) and I'll replace the stock
images, name the files properly (for example `the-elegance-hotel-zirakpur-exterior.webp`,
`the-elegance-hotel-deluxe-room.webp`, `the-elegance-hotel-reception.webp`) and write accurate alt text:

- [ ] Building exterior, day and evening, with the sign
- [ ] Entrance and reception
- [ ] Deluxe Room: bed, wider room view, bathroom
- [ ] Super Deluxe Room: bed, seating corner, bathroom
- [ ] Corridors or lounge, dining area (if any), parking

## 12. Owner checklist: authority (slow, steady, legitimate)

- [ ] Same name, address and phone on: Google, Bing Places, Apple Business Connect, Justdial, Sulekha, TripAdvisor, MakeMyTrip/Goibibo, Booking.com, Agoda and any OTA you use. Each listing should link to the website.
- [ ] The Ambience Hotel website should link to `https://www.theelegancehotel.com/` from its "Our hotels" or footer area.
- [ ] Local partners (wedding venues, corporate offices, event planners in the Tricity) linking to you for guest stays.
- [ ] Don't buy links or reviews.

## 13. What I can do next without you

- Add the GA4 ID as soon as you send it.
- Replace photos and alt text once you share real photos.
- Re-run Lighthouse after each change.
