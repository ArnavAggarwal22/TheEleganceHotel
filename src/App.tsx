import { Suspense, lazy, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Loader from '@/components/Loader';
import FloatingContact from '@/components/FloatingContact';
import { EASE } from '@/components/Reveal';
import ConsentBanner from '@/components/ConsentBanner';
import { INTRO_MS, markIntroDone, showIntro } from '@/lib/intro';
import { useSeo } from '@/seo/useSeo';
import Home from '@/pages/Home';

// Every page except the home page loads on demand, so the first visit downloads less code.
const Rooms = lazy(() => import('@/pages/Rooms'));
const RoomDetail = lazy(() => import('@/pages/RoomDetail'));
const Booking = lazy(() => import('@/pages/Booking'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const OurHotels = lazy(() => import('@/pages/OurHotels'));
const Location = lazy(() => import('@/pages/Location'));
const AboutUs = lazy(() => import('@/pages/AboutUs'));
const Contact = lazy(() => import('@/pages/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const SignIn = lazy(() => import('@/pages/SignIn'));
const Account = lazy(() => import('@/pages/Account'));
const PrivacyPolicy = lazy(() => import('@/pages/Policies').then((m) => ({ default: m.PrivacyPolicy })));
const TermsOfStay = lazy(() => import('@/pages/Policies').then((m) => ({ default: m.TermsOfStay })));
const CancellationPolicy = lazy(() => import('@/pages/Policies').then((m) => ({ default: m.CancellationPolicy })));
const AdminApp = lazy(() => import('@/admin/AdminApp'));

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
  const [loading, setLoading] = useState(showIntro);
  useSeo();

  useEffect(() => {
    if (!showIntro) return;
    const t = setTimeout(() => { setLoading(false); markIntroDone(); }, INTRO_MS);
    return () => clearTimeout(t);
  }, []);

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
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <HashScroller />
      {!bare && <Navbar />}
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })}>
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
