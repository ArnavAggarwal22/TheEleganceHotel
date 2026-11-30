import { Link } from 'react-router-dom';
import { ArrowRight, BedDouble, Clock, MapPin, Users } from 'lucide-react';
import { ReviewCta } from '@/components/GoogleLinks';
import PlainHero from '@/components/PlainHero';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { AMBIENCE, AMENITIES, HOTEL, PARENT_BRAND } from '@/data/hotel';

const FACTS = [
  { icon: BedDouble, label: 'Rooms', value: '16 rooms: 13 Deluxe and 3 Super Deluxe' },
  { icon: Users, label: 'Guests', value: 'Up to 2 guests per room' },
  { icon: Clock, label: 'Timings', value: `Check-in ${HOTEL.checkIn} · Check-out ${HOTEL.checkOut}` },
  { icon: MapPin, label: 'Address', value: HOTEL.addressOneLine },
];

const AboutUs = () => (
  <>
    <PlainHero
      eyebrow="About us"
      title={<>About The Elegance Hotel <em className="italic text-gold-light">by Ambience</em></>}
      intro="A 16-room hotel in Zirakpur, run by the family behind The Ambience Hotel, with warm Punjabi hospitality and easy access to the Chandigarh Tricity."
    />

    <section className="py-20 md:py-28">
      <div className="container grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading eyebrow="Our story" title={<>The next chapter of <em className="italic text-gold-dark">Ambience</em> hospitality</>} />
          <Reveal delay={0.15}>
            <p className="mt-8 text-[15.5px] leading-relaxed text-ink/65">{PARENT_BRAND.story}</p>
            <p className="mt-5 text-[15.5px] leading-relaxed text-ink/65">
              At The Elegance Hotel we keep things simple: comfortable, well-kept rooms, a team that is easy to reach and
              direct booking with no surprises. Guests come to us for business in the Tricity, family visits, weddings in
              the area and stopovers on the Ambala–Chandigarh Expressway.
            </p>
            <p className="mt-5 text-[15.5px] leading-relaxed text-ink/65">
              Our sister property,{' '}
              <a href={AMBIENCE.website} target="_blank" rel="noopener noreferrer" className="text-gold-dark link-underline">The Ambience Hotel</a>,
              hosts weddings and events in its banquet hall.{' '}
              <Link to="/our-hotels" className="text-gold-dark link-underline">Meet the family</Link>.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="bg-ink p-8 text-ivory sm:p-10">
            <h2 className="font-display text-3xl">The hotel at a glance</h2>
            <dl className="mt-8 space-y-6">
              {FACTS.map((f) => (
                <div key={f.label} className="flex gap-4">
                  <f.icon size={18} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" />
                  <div>
                    <dt className="text-[10px] uppercase tracking-luxe text-gold">{f.label}</dt>
                    <dd className="mt-1 text-[15px] text-ivory/80">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/rooms" className="btn-gold">See the Rooms <ArrowRight size={15} /></Link>
              <Link to="/location" className="btn-ghost-light">Location</Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="bg-ivory-200 py-20 md:py-28">
      <div className="container">
        <SectionHeading align="center" eyebrow="During your stay" title={<>Services and <em className="italic text-gold-dark">comforts</em></>} />
        <ul className="mx-auto mt-12 grid max-w-5xl gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {AMENITIES.map((a) => (
            <li key={a.title}>
              <h3 className="text-xl">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{a.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="py-20 md:py-28">
      <div className="container">
        <Reveal><ReviewCta /></Reveal>
        <p className="mt-10 text-center text-sm text-ink/55">
          Ready to stay? <Link to="/book" className="text-gold-dark link-underline">Book directly</Link> or{' '}
          <Link to="/contact" className="text-gold-dark link-underline">contact our team</Link>.
        </p>
      </div>
    </section>
  </>
);

export default AboutUs;
