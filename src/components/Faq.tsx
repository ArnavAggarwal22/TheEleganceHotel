import { Plus } from 'lucide-react';
import { FAQS } from '@/seo/site';
import SectionHeading from './SectionHeading';

/**
 * Frequently asked questions as native <details> elements: the answers are real page text that
 * visitors open with a tap (and that works without JavaScript and for screen readers).
 */
const Faq = () => (
  <section id="faq" className="py-24 md:py-32">
    <div className="container grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <SectionHeading
          eyebrow="Good to know"
          title={<>Frequently asked <em className="italic text-gold-dark">questions</em></>}
          intro="Quick answers about our location, rooms and booking. Anything else? Call or WhatsApp us."
        />
      </div>
      <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-8">
        {FAQS.map((f) => (
          <details key={f.q} className="group py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-2xl leading-snug text-ink sm:text-[1.7rem]">{f.q}</h3>
              <Plus size={18} strokeWidth={1.5} className="shrink-0 text-gold-dark transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-ink/65">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
