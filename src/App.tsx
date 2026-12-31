import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { CartDrawer } from './components/CartDrawer';
import { Cursor } from './components/Cursor';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NextPage } from './components/NextPage';
import { CartProvider } from './lib/cart';
import { resetScroll, setLenis } from './lib/scroll';
import { Explore } from './sections/Explore';
import { FinalCta } from './sections/FinalCta';
import { Opening } from './sections/Opening';
import { ProblemReveal } from './sections/ProblemReveal';
import { ProductReveal } from './sections/ProductReveal';
import { Purification } from './sections/Purification';
import { Showcase } from './sections/Showcase';
import { Transformation } from './sections/Transformation';
import { Trust } from './sections/Trust';

gsap.registerPlugin(ScrollTrigger);

const titles: Record<string, string> = {
  '/': 'CRYSTAL — Looks clear. Is it really?',
  '/problem': 'The unseen — CRYSTAL',
  '/technology': 'Our Technology — CRYSTAL',
  '/purification': 'How purification works — CRYSTAL',
  '/transformation': 'The transformation — CRYSTAL',
  '/products': 'CRYSTAL One — Products',
  '/explore': "What's in your water — CRYSTAL",
  '/story': 'Our Story — CRYSTAL',
  '/support': 'Make every drop count — CRYSTAL',
};

/** Scrolls to the top and refreshes scroll triggers each time the page changes. */
function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = titles[pathname] ?? 'CRYSTAL';
    resetScroll();
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 450);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}

export default function App() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      return () => window.removeEventListener('load', refresh);
    }

    const lenis = new Lenis({
      lerp: 0.13,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
    });
    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    if (import.meta.env.DEV) {
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    }

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => undefined);

    return () => {
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      setLenis(null);
      if (import.meta.env.DEV) {
        delete (window as unknown as { __lenis?: Lenis }).__lenis;
      }
    };
  }, []);

  return (
    <CartProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Cursor />
      <Navbar />
      <RouteEffects />
      <main id="main">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Opening />
                <NextPage to="/problem" index="02" label="What you don't see" />
              </>
            }
          />
          <Route
            path="/problem"
            element={
              <>
                <ProblemReveal />
                <NextPage to="/technology" index="03" label="Meet CRYSTAL" />
              </>
            }
          />
          <Route
            path="/technology"
            element={
              <>
                <ProductReveal />
                <NextPage to="/purification" index="04" label="How purification works" />
              </>
            }
          />
          <Route
            path="/purification"
            element={
              <>
                <Purification />
                <NextPage to="/transformation" index="05" label="The transformation" />
              </>
            }
          />
          <Route
            path="/transformation"
            element={
              <>
                <Transformation />
                <NextPage to="/products" index="06" label="CRYSTAL One" />
              </>
            }
          />
          <Route
            path="/products"
            element={
              <>
                <Showcase />
                <NextPage to="/explore" index="07" label="What's in your water" />
              </>
            }
          />
          <Route
            path="/explore"
            element={
              <>
                <Explore />
                <NextPage to="/story" index="08" label="Why CRYSTAL" />
              </>
            }
          />
          <Route
            path="/story"
            element={
              <>
                <Trust />
                <NextPage to="/support" index="09" label="Make every drop count" />
              </>
            }
          />
          <Route path="/support" element={<FinalCta />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
