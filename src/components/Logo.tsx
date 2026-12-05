import { Link } from 'react-router-dom';
import crest from '@/assets/brand/elegance-crest.webp';
import logo from '@/assets/brand/elegance-logo.webp';

/**
 * Brand marks, cut from the official logo "Final Logo Elegance Hotel.png" (black background
 * made transparent, colours unchanged):
 *  - Crest  → the "E" crest on its own (for small spaces: navbar, icons)
 *  - Lockup → the full logo: crest, "The Elegance Hotel" and "By Ambience"
 */
export const Crest = ({ className = 'h-11 w-11' }: { className?: string }) => (
  <img src={crest} alt="" aria-hidden="true" width={192} height={192} draggable={false} className={`object-contain ${className}`} />
);

/** `eager` for pages where the logo is at the top of the screen; otherwise it loads when scrolled near. */
export const Lockup = ({ className = 'w-64', eager = false }: { className?: string; eager?: boolean }) => (
  <img src={logo} alt="The Elegance Hotel by Ambience" width={600} height={659} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} className={`h-auto object-contain ${className}`} />
);

const Logo = ({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) => (
  <Link to="/" className={`group flex items-center gap-3 ${className}`} aria-label="The Elegance Hotel by Ambience — home">
    <Crest className="h-11 w-11 shrink-0 transition-transform duration-700 group-hover:scale-110 sm:h-12 sm:w-12" />
    <span className="flex flex-col leading-none">
      <span className={`whitespace-nowrap font-display text-[15px] font-medium uppercase tracking-[0.14em] sm:text-[18px] sm:tracking-[0.16em] ${tone === 'light' ? 'text-ivory' : 'text-ink'}`}>
        The Elegance Hotel
      </span>
      <span className="mt-1.5 font-display text-[13px] italic tracking-[0.06em] text-gold-light sm:text-[14px]">
        by Ambience
      </span>
    </span>
  </Link>
);

export default Logo;
