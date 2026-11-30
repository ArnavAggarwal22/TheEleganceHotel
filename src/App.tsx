import { Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import { EASE } from '@/components/Reveal';
import ConsentBanner from '@/components/ConsentBanner';
import { lazyPage } from '@/lib/lazyPage';
import { useSeo } from '@/seo/useSeo';
import Home from '@/pages/Home';

// Every page except the home page loads on demand, so the first visit downloads less code.
const Rooms = lazyPage(() => import('@/pages/Rooms'));
const RoomDetail = lazyPage(() => import('@/pages/RoomDetail'));
const Booking = lazyPage(() => import('@/pages/Booking'));
const Gallery = lazyPage(() => import('@/pages/Gallery'));
const OurHotels = lazyPage(() => import('@/pages/OurHotels'));
const Location = lazyPage(() => import('@/pages/Location'));
const AboutUs = lazyPage(() => import('@/pages/AboutUs'));
const Contact = lazyPage(() => import('@/pages/Contact'));
const NotFound = lazyPage(() => import('@/pages/NotFound'));
const SignIn = lazyPage(() => import('@/pages/SignIn'));
const Account = lazyPage(() => import('@/pages/Account'));
const PrivacyPolicy = lazyPage(() => import('@/pages/Policies').then((m) => ({ default: m.PrivacyPolicy })));
const TermsOfStay = lazyPage(() => import('@/pages/Policies').then((m) => ({ default: m.TermsOfStay })));
const CancellationPolicy = lazyPage(() => import('@/pages/Policies').then((m) => ({ default: m.CancellationPolicy })));
const AdminApp = lazyPage(() => import('@/admin/AdminApp'));

const PAGES_BY_PATH: Record<string, { preload: () => Promise<void> } | null> = {
  '/': null,
  '/rooms': Rooms,
  '/book': Booking,
  '/gallery': Gallery,
  '/our-hotels': OurHotels,
  '/location': Location,
  '/about-us': AboutUs,
  '/contact': Contact,
  '/signin': SignIn,
  '/account': Account,
  '/privacy': PrivacyPolicy,
  '/terms': TermsOfStay,
  '/cancellation-policy': CancellationPolicy,
};

/** Loads the code for the page at `pathname` (used before the first render and by the build). */
export function preloadPage(pathname: string): Promise<void> {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/admin' || path.startsWith('/admin/')) return AdminApp.preload();
  if (/^\/rooms\/[^/]+$/.test(path)) return RoomDetail.preload();
  if (path in PAGES_BY_PATH) return PAGES_BY_PATH[path]?.preload() ?? Promise.resolve();
  return NotFound.preload();
}

/** Scrolls to #hash targets (e.g. /#dining) once they exist on the page. */
const HashScroller = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    let tries = 0;
    const id = setInterval(() => {
      const el = document.querySelector(hash);
      if (el || ++tries > 25) {
        clearInterval(id);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
    return () => clearInterval(id);
  }, [pathname, hash]);
  return null;
};

const PUBLIC_PAGES = [
  '/', '/rooms', '/book', '/gallery', '/our-hotels', '/location', '/about-us', '/contact',
  '/signin', '/account', '/privacy', '/terms', '/cancellation-policy',
];

/** Shown for the split second an on-demand page takes to load. */
const PageFallback = () => <div className="min-h-[70vh] bg-ivory" aria-hidden="true" />;

const Page = ({ children }: { children: React.ReactNode }) => (
  <motion.main
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.45, ease: EASE }}
  >
    {children}
  </motion.main>
);

export default function App() {
  const location = useLocation();
  useSeo();

  const isAdmin = location.pathname === '/admin' || location.pathname.startsWith('/admin/');
  const bare = isAdmin || (!PUBLIC_PAGES.includes(location.pathname) && !location.pathname.startsWith('/rooms/'));

  // The admin dashboard is a separate screen with its own layout (reach it by typing /admin)
  if (isAdmin) {
    return (
      <>
        <Suspense fallback={null}><AdminApp /></Suspense>
        <Toaster position="top-center" />
      </>
    );
  }

  return (
    <>
      <HashScroller />
      {!bare && <Navbar />}
      <AnimatePresence initial={false} mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })}>
        <Suspense key={location.pathname} fallback={<PageFallback />}>
        <Routes location={location}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/rooms" element={<Page><Rooms /></Page>} />
          <Route path="/rooms/:id" element={<Page><RoomDetail /></Page>} />
          <Route path="/book" element={<Page><Booking /></Page>} />
          <Route path="/gallery" element={<Page><Gallery /></Page>} />
          <Route path="/our-hotels" element={<Page><OurHotels /></Page>} />
          <Route path="/location" element={<Page><Location /></Page>} />
          <Route path="/about-us" element={<Page><AboutUs /></Page>} />
          <Route path="/contact" element={<Page><Contact /></Page>} />
          <Route path="/signin" element={<Page><SignIn /></Page>} />
          <Route path="/account" element={<Page><Account /></Page>} />
          <Route path="/privacy" element={<Page><PrivacyPolicy /></Page>} />
          <Route path="/terms" element={<Page><TermsOfStay /></Page>} />
          <Route path="/cancellation-policy" element={<Page><CancellationPolicy /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
        </Suspense>
      </AnimatePresence>
      {!bare && <Footer />}
      {!bare && <FloatingContact />}
      <ConsentBanner />
      <Toaster position="top-center" toastOptions={{ style: { borderRadius: 0, fontFamily: 'Manrope, sans-serif' } }} />
    </>
  );
}
