import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BagIcon, CloseIcon, LogoMark } from './Icons';
import { useCart } from '../lib/cart';
import { lockScroll, scrollToId, scrollToTop } from '../lib/scroll';

const links = [
  { label: 'Home', target: 'home' },
  { label: 'Our Technology', target: 'technology' },
  { label: 'Products', target: 'products' },
  { label: 'Our Story', target: 'story' },
  { label: 'Support', target: 'support' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const { count, openCart } = useCart();

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      setHidden(y > 520 && y > lastY + 4 && !menuOpen);
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const ids = ['home', 'technology', 'products', 'story', 'support'];
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.45;
      let current = '';
      let best = Number.POSITIVE_INFINITY;
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const distance = mid < rect.top ? rect.top - mid : mid > rect.bottom ? mid - rect.bottom : 0;
        if (distance < best) {
          best = distance;
          current = id;
        }
      });
      if (current) setActive((previous) => (previous === current ? previous : current));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    lockScroll(menuOpen);
    return () => lockScroll(false);
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (target: string) => {
    setMenuOpen(false);
    window.setTimeout(() => scrollToId(target), menuOpen ? 80 : 0);
  };

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'nav--glass' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          className="nav__logo"
          onClick={() => {
            setMenuOpen(false);
            scrollToTop();
          }}
          aria-label="CRYSTAL home"
          data-cursor="link"
        >
          <LogoMark className="nav__mark" />
          <span>CRYSTAL</span>
        </button>

        <nav className="nav__links" aria-label="Primary">
          {links.map((link) => (
            <button
              key={link.target}
              className={`nav__link ${active === link.target ? 'is-active' : ''}`}
              onClick={() => go(link.target)}
              aria-current={active === link.target ? 'true' : undefined}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            className="nav__cart"
            onClick={openCart}
            aria-label={`Open shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`}
            data-cursor="link"
          >
            <BagIcon className="h-[1.15rem] w-[1.15rem]" />
            <span className="nav__cart-label">Bag</span>
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  className="nav__badge"
                  initial={{ scale: 0.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.2, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            className="nav__menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className={`nav__burger ${menuOpen ? 'is-open' : ''}`}>
              <i />
              <i />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 5%)' }}
            animate={{ opacity: 1, clipPath: 'circle(140% at 92% 5%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 5%)' }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu__glow" aria-hidden="true" />
            <nav aria-label="Mobile">
              {links.map((link, index) => (
                <motion.button
                  key={link.target}
                  className="mobile-menu__link"
                  onClick={() => go(link.target)}
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="mobile-menu__index">0{index + 1}</span>
                  {link.label}
                </motion.button>
              ))}
            </nav>
            <div className="mobile-menu__foot">
              <span>Water, considered.</span>
              <button
                className="mobile-menu__cart"
                onClick={() => {
                  setMenuOpen(false);
                  window.setTimeout(openCart, 180);
                }}
              >
                <BagIcon className="h-4 w-4" /> View bag {count > 0 ? `(${count})` : ''}
              </button>
            </div>
            <button
              className="mobile-menu__close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
