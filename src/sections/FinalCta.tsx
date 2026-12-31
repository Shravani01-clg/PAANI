import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { DropletScene } from '../components/DropletScene';
import { ArrowDown, ArrowUpRight } from '../components/Icons';

gsap.registerPlugin(ScrollTrigger);

export function FinalCta() {
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    if (reduce) return;
    const section = sectionRef.current;
    if (!section) return;

    progressRef.current = 0;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;
          if (stickyRef.current) stickyRef.current.style.setProperty('--final', p.toFixed(3));
          const reveal = gsap.utils.clamp(0, 1, (p - 0.52) / 0.2);
          const eased = 1 - Math.pow(1 - reveal, 3);
          if (contentRef.current) {
            contentRef.current.style.opacity = String(eased);
            contentRef.current.style.transform = `translate3d(0, ${(1 - eased) * 42}px, 0)`;
            contentRef.current.style.pointerEvents = reveal > 0.6 ? 'auto' : 'none';
          }
          if (cueRef.current) cueRef.current.style.opacity = String(gsap.utils.clamp(0, 1, 0.75 - p * 3));
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reduce]);

  if (reduce) {
    return (
      <section id="cta" className="final final--static" aria-labelledby="final-title">
        <div className="final__sticky">
          <div className="final__bg" aria-hidden="true">
            <span className="final__static-glow" />
            <span className="final__static-ripple final__static-ripple--a" />
            <span className="final__static-ripple final__static-ripple--b" />
            <span className="final__static-ripple final__static-ripple--c" />
          </div>
          <div className="final__content final__content--static">
            <span className="eyebrow">09 — The last drop</span>
            <h2 id="final-title" className="final__title">
              MAKE EVERY
              <br />
              DROP <em>COUNT.</em>
            </h2>
            <p className="final__lede">One glass at a time. One considered purifier. A clearer everyday.</p>
            <div className="final__actions">
              <button className="btn btn--cyan btn--large" onClick={() => navigate('/products')}>
                EXPLORE CRYSTAL <ArrowUpRight className="h-4 w-4" />
              </button>
              <button className="btn btn--ghost btn--large" onClick={() => navigate('/technology')}>
                FIND YOUR PURIFIER
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="cta" ref={sectionRef} className="final" aria-labelledby="final-title">
      <div ref={stickyRef} className="final__sticky">
        <DropletScene progressRef={progressRef} />
        <div className="final__vignette" aria-hidden="true" />
        <div className="final__grain" aria-hidden="true" />

        <div className="final__top">
          <span className="eyebrow">09 — The last drop</span>
          <span className="final__top-note">Slow down. Watch it land.</span>
        </div>

        <div ref={cueRef} className="final__cue" aria-hidden="true">
          <ArrowDown className="h-5 w-5" />
          <span>Scroll to let it fall</span>
        </div>

        <div ref={contentRef} className="final__content">
          <span className="eyebrow final__eyebrow">Clarity, every day</span>
          <h2 id="final-title" className="final__title">
            MAKE EVERY
            <br />
            DROP <em>COUNT.</em>
          </h2>
          <p className="final__lede">One glass at a time. One considered purifier. A clearer everyday.</p>
          <div className="final__actions">
            <button className="btn btn--cyan btn--large" onClick={() => navigate('/products')}>
              EXPLORE CRYSTAL <ArrowUpRight className="h-4 w-4" />
            </button>
            <button className="btn btn--ghost btn--large" onClick={() => navigate('/technology')}>
              FIND YOUR PURIFIER
            </button>
          </div>
        </div>

        <div className="final__side final__side--left" aria-hidden="true">
          <span>H₂O</span>
          <i />
          <span>Pure by design</span>
        </div>
        <div className="final__side final__side--right" aria-hidden="true">
          <span>One drop</span>
          <i />
          <span>Infinite ripples</span>
        </div>
      </div>
    </section>
  );
}
