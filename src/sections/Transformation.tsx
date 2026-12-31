import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const murkSpecks = Array.from({ length: 14 }, (_, index) => ({
  left: `${8 + ((index * 37) % 80)}%`,
  top: `${18 + ((index * 53) % 72)}%`,
  size: `${3 + ((index * 5) % 7)}px`,
  delay: `${index * -0.6}s`,
  duration: `${4 + (index % 4)}s`,
}));

const cleanBubbles = Array.from({ length: 12 }, (_, index) => ({
  left: `${8 + ((index * 41) % 82)}%`,
  size: `${3 + ((index * 7) % 8)}px`,
  delay: `${index * -0.55}s`,
  duration: `${3.6 + (index % 4) * 0.6}s`,
}));

export function Transformation() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (stickyRef.current) stickyRef.current.style.setProperty('--tw', self.progress.toFixed(3));
          },
        },
      });

      gsap.set('.tw-murk', { width: '50%', opacity: 1 });
      gsap.set('.tw-clear', { opacity: 0.35 });
      gsap.set('.tw-glow', { opacity: 0.4, scale: 0.92 });
      gsap.set('.transform__headline', { y: 30, opacity: 0 });

      timeline
        .to('.transform__headline', { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out' }, 0.1)
        .fromTo('.tw-glass', { scale: 0.82, yPercent: 8 }, { scale: 1, yPercent: -1, duration: 2.4, ease: 'power1.out' }, 0)
        .to('.transform__murk-clouds', { xPercent: -22, opacity: 0, duration: 2.2 }, 0.5)
        .to('.transform__half--murky', { clipPath: 'inset(0% 100% 0% 0%)', duration: 2.2, ease: 'power2.inOut' }, 0.55)
        .to('.transform__labels-murky', { opacity: 0, y: -10, duration: 0.6 }, 0.75)
        .to('.tw-murk', { width: '0%', opacity: 0, duration: 1.9, ease: 'power2.inOut' }, 0.8)
        .to('.tw-clear', { opacity: 1, duration: 1.7, ease: 'power2.out' }, 0.95)
        .to('.tw-glow', { opacity: 1, scale: 1.1, duration: 1.4, ease: 'power2.out' }, 1.2)
        .to('.tw-glass', { '--glass-boost': 1, duration: 1.4, ease: 'power2.out' }, 1.2)
        .to('.transform__labels-clear', { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 1.9)
        .to('.transform__flare', { opacity: 0.9, scale: 1.18, duration: 1.2 }, 1.6)
        .to({}, { duration: 0.5 });
    }, section);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      id="transformation"
      ref={sectionRef}
      className={`transform ${reduce ? 'transform--static' : ''}`}
      aria-labelledby="transform-title"
    >
      <div ref={stickyRef} className="transform__sticky">
        <div className="transform__world" aria-hidden="true">
          <div className="transform__half transform__half--clear">
            <span className="transform__ray transform__ray--a" />
            <span className="transform__ray transform__ray--b" />
          </div>
          <div className="transform__half transform__half--murky">
            <div className="transform__murk-clouds">
              <span className="murk-cloud murk-cloud--a" />
              <span className="murk-cloud murk-cloud--b" />
              <span className="murk-cloud murk-cloud--c" />
              <span className="murk-cloud murk-cloud--d" />
            </div>
          </div>
        </div>
        <div className="transform__flare" aria-hidden="true" />
        <div className="transform__vignette" aria-hidden="true" />

        <div className="transform__top">
          <span className="eyebrow eyebrow--ink">05 — The transformation</span>
          <span className="transform__top-note">Same drop. Different story.</span>
        </div>

        <div className="transform__headline">
          <h2 id="transform-title" className="transform__title">
            <span>FROM QUESTIONABLE</span>
            <span className="transform__title-clear">TO CONFIDENT.</span>
          </h2>
        </div>

        <div className="transform__glass-wrap" aria-hidden="true">
          <div className="tw-glow" />
          <div className="tw-glass">
            <div className="tw-liquid">
              <div className="tw-wave" />
              <div className="tw-clear">
                {cleanBubbles.map((bubble, index) => (
                  <i
                    key={index}
                    style={{
                      left: bubble.left,
                      width: bubble.size,
                      height: bubble.size,
                      animationDelay: bubble.delay,
                      animationDuration: bubble.duration,
                    }}
                  />
                ))}
              </div>
              <div className="tw-murk">
                {murkSpecks.map((speck, index) => (
                  <i
                    key={index}
                    style={{
                      left: speck.left,
                      top: speck.top,
                      width: speck.size,
                      height: speck.size,
                      animationDelay: speck.delay,
                      animationDuration: speck.duration,
                    }}
                  />
                ))}
              </div>
              <div className="tw-waterline" />
            </div>
            <div className="tw-rim" />
            <div className="tw-highlight tw-highlight--a" />
            <div className="tw-highlight tw-highlight--b" />
            <div className="tw-base" />
          </div>
          <div className="tw-shadow" />
        </div>

        <div className="transform__labels">
          <div className="transform__label transform__labels-murky">
            <span className="transform__label-dot transform__label-dot--murk" />
            <div>
              <small>Before</small>
              <strong>Cloudy. Uncertain.</strong>
            </div>
          </div>
          <div className="transform__label transform__labels-clear">
            <span className="transform__label-dot transform__label-dot--clear" />
            <div>
              <small>After</small>
              <strong>Clear. Confident.</strong>
            </div>
          </div>
        </div>

        <div className="transform__foot">
          <span>Two worlds.</span>
          <span className="transform__foot-line" aria-hidden="true" />
          <span>One glass.</span>
        </div>
      </div>
    </section>
  );
}
