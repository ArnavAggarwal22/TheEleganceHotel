import { Link } from 'react-router-dom';
import { ArrowRight, Car, Plane, TrainFront } from 'lucide-react';
import { EXT, MapCard } from '@/components/GoogleLinks';
import PlainHero from '@/components/PlainHero';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { BUSINESS, DISTANCES, GOOGLE } from '@/seo/site';

const ROUTES = [
  {
    icon: Car,
    title: 'From Chandigarh',
    text: 'Drive towards Zirakpur and continue to Patiala Chowk on the Ambala–Chandigarh Expressway (NH 152). The hotel is near PNB Bank. Sector 17 is about 12 km away and Elante Mall about 7 km by road.',
  },
  {
    icon: Car,
    title: 'From Panchkula and Mohali',
    text: 'Panchkula (Sector 5) is about 9 km by road and Mohali (Phase 7) about 19 km. Both routes come through Zirakpur to Patiala Chowk.',
  },
  {
    icon: Car,
    title: 'From Ambala and Delhi',
    text: 'Follow NH 152 towards Chandigarh. As you enter Zirakpur, the hotel is on the expressway at Patiala Chowk, near PNB Bank.',
  },
  {
    icon: TrainFront,
    title: 'By train',
    text: 'Chandigarh Railway Station is about 8 km by road. Taxis and app cabs are available at the station; call us if you would like help arranging one.',
  },
  {
    icon: Plane,
    title: 'By air',
    text: 'Chandigarh International Airport serves the Tricity and is a short drive from Zirakpur. Use Get Directions for the live route and travel time from the terminal.',
  },
];

const Location = () => (
  <>
    <PlainHero
      eyebrow="Location & Directions"
      title={<>How to reach The Elegance Hotel, <em className="italic text-gold-light">Zirakpur</em></>}
      intro={`${BUSINESS.addressDisplay}. Quick road links to Chandigarh, Mohali and Panchkula.`}
    />

    <section className="py-20 md:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Find us"
          title={<>Our place on the <em className="italic text-gold-dark">map</em></>}
          intro="The map shows our pin at Patiala Chowk. Get Directions opens Google Maps with turn-by-turn navigation from wherever you are."
        />
        <Reveal className="mt-12">
          <MapCard />
        </Reveal>
      </div>
    </section>

    <section className="bg-ivory-200 py-20 md:py-28">
      <div className="container">
        <SectionHeading eyebrow="Getting here" title={<>Routes to the <em className="italic text-gold-dark">hotel</em></>} />
        <div className="mt-12 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 md:grid-cols-2 lg:grid-cols-3">
          {ROUTES.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.06} className="bg-ivory p-8">
              <r.icon size={22} strokeWidth={1.4} className="text-gold-dark" />
              <h3 className="mt-5 text-2xl">{r.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{r.text}</p>
            </Reveal>
          ))}
          <Reveal className="flex flex-col justify-center gap-4 bg-ink p-8 text-ivory">
            <p className="font-display text-2xl leading-snug">Need help on the way?</p>
            <p className="text-sm text-ivory/60">Call or WhatsApp {BUSINESS.phoneDisplay} and our front desk will guide you.</p>
            <a href={GOOGLE.directions} {...EXT} className="btn-gold self-start">Get Directions</a>
          </Reveal>
        </div>
      </div>
    </section>

    <section className="py-20 md:py-28">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Distances"
            title={<>Around the <em className="italic text-gold-dark">Tricity</em></>}
            intro="Approximate road distances from the hotel, measured on map data. Travel times depend on traffic, so check Google Maps before you set out."
          />
          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
            <Link to="/book" className="btn-dark">Book Your Stay <ArrowRight size={15} /></Link>
            <Link to="/contact" className="btn-ghost-dark">Contact Us</Link>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7">
          <table className="w-full text-left text-[15px]">
            <caption className="sr-only">Road distances from The Elegance Hotel</caption>
            <thead>
              <tr className="border-b border-ink/15 text-[10px] uppercase tracking-[0.22em] text-ink/45">
                <th scope="col" className="py-3 font-semibold">Place</th>
                <th scope="col" className="py-3 text-right font-semibold">By road</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {DISTANCES.map((d) => (
                <tr key={d.place}>
                  <td className="py-4 text-ink/75">{d.place}</td>
                  <td className="py-4 text-right font-display text-xl text-gold-dark">≈ {d.km} km</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  </>
);

export default Location;
