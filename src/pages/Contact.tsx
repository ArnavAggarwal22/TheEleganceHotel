import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import EnquiryForm from '@/components/EnquiryForm';
import { EXT, MapCard, ReviewCta } from '@/components/GoogleLinks';
import PlainHero from '@/components/PlainHero';
import Reveal from '@/components/Reveal';
import { HOTEL } from '@/data/hotel';
import { CONTACT_LINKS, GOOGLE } from '@/seo/site';

const CHANNELS = [
  { icon: Phone, label: 'Call', value: HOTEL.phoneDisplay, href: CONTACT_LINKS.tel, external: false },
  { icon: MessageCircle, label: 'WhatsApp', value: HOTEL.phoneDisplay, href: CONTACT_LINKS.whatsapp, external: true },
  { icon: Mail, label: 'Email', value: HOTEL.email, href: CONTACT_LINKS.email, external: false },
  { icon: MapPin, label: 'Directions', value: 'Open in Google Maps', href: GOOGLE.directions, external: true },
];

const Contact = () => (
  <>
    <PlainHero
      eyebrow="Contact"
      title={<>Contact The Elegance <em className="italic text-gold-light">Hotel</em></>}
      intro="Reservations, questions, corporate stays or directions: call, WhatsApp, email or send us a message below."
    />

    <section className="py-20 md:py-24">
      <div className="container">
        <h2 className="eyebrow mb-8">Ways to reach us</h2>
        <div className="grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              {...(c.external ? EXT : {})}
              className="group flex flex-col gap-4 bg-ivory p-8 transition hover:bg-ink hover:text-ivory"
            >
              <c.icon size={22} strokeWidth={1.4} className="text-gold-dark group-hover:text-gold" />
              <span className="text-[10px] uppercase tracking-luxe text-ink/45 group-hover:text-gold">{c.label}</span>
              <span className="font-display text-xl leading-tight [overflow-wrap:anywhere] sm:text-2xl">{c.value}</span>
            </a>
          ))}
        </div>

        <Reveal className="mt-6">
          <MapCard />
        </Reveal>

        <EnquiryForm className="mt-6 border border-ink/10" heading="h2" />

        <p className="mt-6 text-sm text-ink/55">
          Want to book now? Use our <Link to="/book" className="text-gold-dark link-underline">booking page</Link> to see
          live prices, or read <Link to="/location" className="text-gold-dark link-underline">how to reach us</Link>.
        </p>
      </div>
    </section>

    <section className="bg-ivory-200 py-20 md:py-24">
      <div className="container">
        <Reveal><ReviewCta /></Reveal>
      </div>
    </section>
  </>
);

export default Contact;
