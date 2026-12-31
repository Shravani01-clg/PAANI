import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { CartDrawer } from './components/CartDrawer';
import { Cursor } from './components/Cursor';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { CartProvider } from './lib/cart';
import { setLenis } from './lib/scroll';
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

export default function App() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      return () => window.removeEventListener('load', refresh);
    }

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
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
    const refreshTimer = window.setTimeout(refresh, 1200);

    return () => {
      window.clearTimeout(refreshTimer);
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
      <main id="main">
        <Opening />
        <ProblemReveal />
        <ProductReveal />
        <Purification />
        <Transformation />
        <Showcase />
        <Explore />
        <Trust />
        <FinalCta />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
