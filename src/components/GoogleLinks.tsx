import { ExternalLink, MapPin, MessageCircle, Navigation, Phone, Star } from 'lucide-react';
import { CONTACT_LINKS, GOOGLE } from '@/seo/site';
import { HOTEL } from '@/data/hotel';

/** Shared settings for links that leave the site. */
export const EXT = { target: '_blank', rel: 'noopener noreferrer' } as const;

const pill =
  'inline-flex items-center gap-2 border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition';

/** Map embed + address + the official Google buttons. Used on Home, Location and Contact. */
export const MapCard = ({ title = 'Map showing The Elegance Hotel in Zirakpur' }: { title?: string }) => (
  <div className="grid gap-6 lg:grid-cols-12">
    <div className="relative min-h-[360px] overflow-hidden bg-ink lg:col-span-7">
      <iframe
        title={title}
        src={GOOGLE.embed}
        className="absolute inset-0 h-full w-full grayscale-[40%] contrast-[1.05]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
    <div className="flex flex-col justify-between gap-8 bg-ink p-8 text-ivory sm:p-10 lg:col-span-5">
      <address className="not-italic">
        <p className="text-[10px] uppercase tracking-luxe text-gold">Address</p>
        <p className="mt-3 font-display text-2xl leading-snug">
          <span className="block">{HOTEL.name}</span>
          {HOTEL.addressLines.map((l) => <span key={l} className="block text-ivory/80">{l}</span>)}
        </p>
        <p className="mt-6 text-[10px] uppercase tracking-luxe text-gold">Reservations</p>
        <a href={CONTACT_LINKS.tel} className="mt-2 block font-display text-3xl transition hover:text-gold-light">{HOTEL.phoneDisplay}</a>
        <p className="mt-2 text-sm text-ivory/50">Check-in {HOTEL.checkIn} · Check-out {HOTEL.checkOut}</p>
      </address>
      <div className="flex flex-wrap gap-3">
        <a href={GOOGLE.directions} {...EXT} className={`${pill} border-gold bg-gold text-ink hover:bg-gold-light`}>
          <Navigation size={13} /> Get Directions
        </a>
        <a href={GOOGLE.maps} {...EXT} className={`${pill} border-ivory/25 hover:border-gold hover:text-gold-light`}>
          <MapPin size={13} /> View on Google Maps
        </a>
        <a href={CONTACT_LINKS.whatsapp} {...EXT} className={`${pill} border-ivory/25 hover:border-gold hover:text-gold-light`}>
          <MessageCircle size={13} /> WhatsApp
        </a>
      </div>
    </div>
  </div>
);

/** "Your Experience Matters": the official Google review, reviews and profile links. No copied ratings. */
export const ReviewCta = ({ tone = 'light' }: { tone?: 'light' | 'dark' }) => {
  const dark = tone === 'dark';
  return (
    <div className={`mx-auto max-w-3xl border p-8 text-center sm:p-12 ${dark ? 'border-ivory/10 bg-ink text-ivory' : 'border-ink/10 bg-ivory text-ink'}`}>
      <Star size={30} strokeWidth={1.2} className="mx-auto text-gold" />
      <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">Your Experience Matters</h2>
      <p className={`mx-auto mt-4 max-w-xl text-[15px] leading-relaxed ${dark ? 'text-ivory/60' : 'text-ink/60'}`}>
        Stayed with us? A short review on Google helps other travellers choose with confidence, and helps our team keep
        improving.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a href={GOOGLE.writeReview} {...EXT} className="btn-gold">
          <Star size={14} /> Share Your Experience
        </a>
        <a href={GOOGLE.readReviews} {...EXT} className={dark ? 'btn-ghost-light' : 'btn-ghost-dark'}>
          Read Google Reviews <ExternalLink size={13} />
        </a>
      </div>
      <a href={GOOGLE.profile} {...EXT} className={`mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] link-underline ${dark ? 'text-gold-light' : 'text-gold-dark'}`}>
        View Our Google Profile <ExternalLink size={12} />
      </a>
    </div>
  );
};

/** Call / WhatsApp / directions row for page footers and contact blocks. */
export const QuickContact = () => (
  <div className="flex flex-wrap gap-3">
    <a href={CONTACT_LINKS.tel} className="btn-dark"><Phone size={14} /> Call {HOTEL.phoneDisplay}</a>
    <a href={CONTACT_LINKS.whatsapp} {...EXT} className="btn-ghost-dark"><MessageCircle size={14} /> WhatsApp Us</a>
  </div>
);
