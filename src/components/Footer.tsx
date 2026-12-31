import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, LogoMark } from './Icons';
import { scrollToTop } from '../lib/scroll';

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'The unseen', to: '/problem' },
      { label: 'Our Technology', to: '/technology' },
      { label: 'How it works', to: '/purification' },
      { label: 'Products', to: '/products' },
    ],
  },
  {
    title: 'Discover',
    links: [
      { label: 'Our Story', to: '/story' },
      { label: 'What’s in your water', to: '/explore' },
      { label: 'The transformation', to: '/transformation' },
      { label: 'Make every drop count', to: '/support' },
    ],
  },
];

export function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const go = (to: string) => {
    if (to === pathname) scrollToTop();
    else navigate(to);
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <button className="footer__logo" onClick={() => go('/')} aria-label="CRYSTAL home">
              <LogoMark className="footer__mark" />
              <span>CRYSTAL</span>
            </button>
            <p>
              A new kind of water purifier, designed to make clarity feel ordinary.
            </p>
            <span className="footer__tag">Water, considered.</span>
          </div>

          <div className="footer__cols">
            {columns.map((column) => (
              <div key={column.title} className="footer__col">
                <h3>{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <button onClick={() => go(link.to)}>{link.label}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="footer__col footer__col--support">
              <h3>Support</h3>
              <p>Questions about CRYSTAL One, installation or care?</p>
              <a href="mailto:hello@crystalwater.example" className="footer__mail">
                hello@crystalwater.example <ArrowUpRight className="h-4 w-4" />
              </a>
              <span className="footer__hours">Mon–Sat · 9:00–18:00 IST</span>
            </div>
          </div>
        </div>

        <div className="footer__word" aria-hidden="true">
          CRYSTAL
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} CRYSTAL. Concept storefront.</span>
          <span className="footer__bottom-mid">Designed for clearer everyday rituals.</span>
          <div className="footer__legal">
            <button onClick={() => go('/story')}>Our approach</button>
            <button onClick={() => go('/explore')}>Educational visual only</button>
            <button onClick={scrollToTop}>
              Back to top <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
