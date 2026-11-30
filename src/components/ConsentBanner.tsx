import { useState } from 'react';
import { Link } from 'react-router-dom';
import { analyticsAvailable, readConsent, setConsent } from '@/lib/analytics';

/** Small, non-blocking cookie choice. Only appears when Google Analytics is configured. */
const ConsentBanner = () => {
  const [open, setOpen] = useState(() => analyticsAvailable && readConsent() === null);
  if (!open) return null;
  const choose = (v: 'granted' | 'denied') => {
    setConsent(v);
    setOpen(false);
  };
  return (
    <div role="region" aria-label="Cookie choice" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl border border-ink/10 bg-ivory p-5 text-sm text-ink/75 shadow-2xl sm:bottom-5">
      <p>
        We'd like to use Google Analytics cookies to understand how visitors use this site. No personal details are
        shared. See our <Link to="/privacy" className="text-gold-dark link-underline">Privacy Policy</Link>.
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => choose('granted')} className="btn-dark !px-5 !py-2.5">Accept</button>
        <button type="button" onClick={() => choose('denied')} className="btn-ghost-dark !px-5 !py-2.5">Decline</button>
      </div>
    </div>
  );
};

export default ConsentBanner;
