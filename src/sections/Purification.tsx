import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from '../components/Icons';
import { lockScroll, scrollToY } from '../lib/scroll';

gsap.registerPlugin(ScrollTrigger);

type Stage = {
  id: string;
  label: string;
  short: string;
  title: string;
  body: string;
  handles: string;
  icon: 'sediment' | 'carbon' | 'membrane' | 'uv' | 'mineral';
};

const stages: Stage[] = [
  {
    id: 'sediment',
    label: 'Sediment filtration',
    short: 'Sediment',
    title: 'First, the obvious goes.',
    body: 'Water passes through a sediment stage that captures sand, silt and rust particles before they can reach the finer layers.',
    handles: 'Sand · Silt · Rust',
    icon: 'sediment',
  },
  {
    id: 'carbon',
    label: 'Activated carbon',
    short: 'Carbon',
    title: 'Then, the taste turns cleaner.',
    body: 'An activated carbon stage works on chlorine and the tastes and odours that often come with it. Water starts to taste like water again.',
    handles: 'Chlorine · Odour · Taste',
    icon: 'carbon',
  },
  {
    id: 'membrane',
    label: 'Reverse osmosis',
    short: 'Membrane',
    title: 'A finer kind of separation.',
    body: 'Water is pushed through a semi-permeable membrane to help reduce dissolved impurities, salts and heavy metals that a simple filter can miss.',
    handles: 'Dissolved solids · Salts · Heavy metals',
    icon: 'membrane',
  },
  {
    id: 'uv',
    label: 'UV purification',
    short: 'UV light',
    title: 'Light does the quiet work.',
    body: 'A UV stage treats the water with ultraviolet light as a final polishing step, targeting microorganisms without adding anything to the water.',
    handles: 'Microorganisms',
    icon: 'uv',
  },
  {
    id: 'mineral',
    label: 'Mineral finishing',
    short: 'Minerals',
    title: 'A final touch of balance.',
    body: 'A mineral finishing stage adds back a measured touch of beneficial minerals for a rounder taste and a more refreshing finish.',
    handles: 'Taste · Balance · Finish',
    icon: 'mineral',
  },
];

function StageIcon({ icon }: { icon: Stage['icon'] }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <svg viewBox="0 0 64 64" className="stage-icon" aria-hidden="true">
      {icon === 'sediment' && (
        <>
          <circle cx="32" cy="32" r="24" {...common} />
          <circle cx="32" cy="32" r="15" {...common} strokeDasharray="2 4" />
          <circle cx="23" cy="24" r="2.6" fill="currentColor" />
          <circle cx="38" cy="19" r="1.8" fill="currentColor" />
          <circle cx="41" cy="30" r="3" fill="currentColor" />
          <circle cx="29" cy="38" r="2" fill="currentColor" />
          <circle cx="44" cy="42" r="1.6" fill="currentColor" />
          <path d="M32 2v8M32 54v8M2 32h8M54 32h8" {...common} />
        </>
      )}
      {icon === 'carbon' && (
        <>
          <path d="M32 5 54 18v28L32 59 10 46V18L32 5Z" {...common} />
          <circle cx="32" cy="22" r="5" {...common} />
          <circle cx="22" cy="37" r="5" {...common} />
          <circle cx="42" cy="37" r="5" {...common} />
          <circle cx="32" cy="46" r="3" {...common} />
          <path d="M28 25.5 25 32M36 25.5 39 32M27 39l3 5M37 39l-3 5" {...common} />
        </>
      )}
      {icon === 'membrane' && (
        <>
          <path d="M4 19c8-7 16 7 24 0s16 7 24 0 8 0 8 0M4 32c8-7 16 7 24 0s16 7 24 0 8 0 8 0M4 45c8-7 16 7 24 0s16 7 24 0 8 0 8 0" {...common} />
          <circle cx="14" cy="11" r="2.2" fill="currentColor" />
          <circle cx="30" cy="8" r="1.6" fill="currentColor" />
          <circle cx="46" cy="12" r="2.6" fill="currentColor" />
          <circle cx="38" cy="56" r="2" fill="currentColor" />
          <circle cx="54" cy="55" r="2.4" fill="currentColor" />
          <path d="M22 11v0M54 26v0" {...common} />
        </>
      )}
      {icon === 'uv' && (
        <>
          <path d="M32 8c-6 10-12 15-12 23a12 12 0 0 0 24 0c0-8-6-13-12-23Z" {...common} />
          <path d="M32 3v3M12 12l3 3M52 12l-3 3M7 30h4M53 30h4M17 49l3-3M47 49l-3-3" {...common} />
          <path d="M26 31c1 4 3 6 7 7" {...common} />
        </>
      )}
      {icon === 'mineral' && (
        <>
          <path d="M32 7c.7 11 4.5 17 16 18-11.5 1-15.3 7-16 18-.7-11-4.5-17-16-18 11.5-1 15.3-7 16-18Z" {...common} />
          <path d="M49 39c.3 5 2 7.5 7 8-5 .5-6.7 3-7 8-.3-5-2-7.5-7-8 5-.5 6.7-3 7-8ZM13 42c.2 3.5 1.5 5.2 4.8 5.6-3.3.4-4.6 2.1-4.8 5.6-.2-3.5-1.5-5.2-4.8-5.6 3.3-.4 4.6-2.1 4.8-5.6Z" {...common} />
        </>
      )}
    </svg>
  );
}

export function Purification() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const stageVarRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const section = sectionRef.current;
    if (!section) return;

    lockScroll(false);
    let previous = -1;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          const index = Math.min(stages.length - 1, Math.floor(p * stages.length));
          if (index !== previous) {
            previous = index;
            setActive(index);
          }
          if (progressRef.current) progressRef.current.style.transform = `scaleX(${Math.max(0.015, p)})`;
          if (stageVarRef.current) {
            stageVarRef.current.style.setProperty('--clarity', p.toFixed(3));
            stageVarRef.current.dataset.stage = String(index);
          }
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reduce]);

  const jumpToStage = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const distance = Math.max(1, section.offsetHeight - window.innerHeight);
    const top = section.offsetTop + distance * ((index + 0.12) / stages.length);
    if (reduce) {
      setActive(index);
      return;
    }
    scrollToY(top);
  };

  if (reduce) {
    return (
      <section id="purification" className="purify purify--static" aria-labelledby="purify-title">
        <div className="container purify__static-inner">
          <span className="eyebrow eyebrow--ink">04 — How purification works</span>
          <h2 id="purify-title" className="purify__static-title">
            Five quiet steps.
            <br />
            <em>One clear result.</em>
          </h2>
          <div className="purify__static-grid">
            {stages.map((stage, index) => (
              <article key={stage.id}>
                <span>0{index + 1}</span>
                <StageIcon icon={stage.icon} />
                <h3>{stage.label}</h3>
                <p>{stage.body}</p>
              </article>
            ))}
          </div>
          <p className="purify__disclaimer">Illustrative journey. Exact filter configuration depends on the model.</p>
        </div>
      </section>
    );
  }

  const stage = stages[active];

  return (
    <section id="purification" ref={sectionRef} className="purify" aria-labelledby="purify-title">
      <div ref={stickyRef} className="purify__sticky">
        <div ref={stageVarRef} className="purify__stage" style={{ '--clarity': 0 } as React.CSSProperties}>
          <div className="purify__backdrop" aria-hidden="true">
            <span className="purify__backdrop-orb purify__backdrop-orb--a" />
            <span className="purify__backdrop-orb purify__backdrop-orb--b" />
          </div>

          <div className="purify__top">
            <span className="eyebrow eyebrow--ink">04 — How purification works</span>
            <span className="purify__top-note">Follow the water, stage by stage.</span>
          </div>

          <div className="purify__grid">
            <div className="purify__copy">
              <div className="purify__count" aria-hidden="true">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={stage.id}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -50, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    0{active + 1}
                  </motion.span>
                </AnimatePresence>
                <small>/ 05</small>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.id}
                  className="purify__copy-inner"
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="purify__stage-label">{stage.label}</span>
                  <h2 id="purify-title" className="purify__title">
                    {stage.title}
                  </h2>
                  <p className="purify__body">{stage.body}</p>
                  <div className="purify__handles">
                    <span>Works on</span>
                    <strong>{stage.handles}</strong>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="purify__visual" aria-hidden="true">
              <figure className="purify__film-wrap">
                <video
                  className="purify__film"
                  src="/videos/filtration.mp4"
                  poster="/images/filtration-top.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
                <figcaption>
                  <i />
                  Live filtration
                </figcaption>
              </figure>
              <div className="purifier">
                <div className="purifier__halo" />
                <div className="purifier__cap">
                  <span />
                  <i />
                </div>
                <div className="purifier__shell">
                  <div className="purifier__glass">
                    <div className="purifier__water purifier__water--raw" />
                    <div className="purifier__water purifier__water--clean" />
                    <div className="purifier__dirt">
                      {Array.from({ length: 10 }, (_, index) => (
                        <i
                          key={index}
                          style={{
                            left: `${14 + ((index * 29) % 72)}%`,
                            animationDelay: `${index * -0.55}s`,
                            animationDuration: `${2.6 + (index % 4) * 0.45}s`,
                          }}
                        />
                      ))}
                    </div>
                    <div className="purifier__bubbles">
                      {Array.from({ length: 12 }, (_, index) => (
                        <i
                          key={index}
                          style={{
                            left: `${10 + ((index * 31) % 80)}%`,
                            animationDelay: `${index * -0.48}s`,
                            animationDuration: `${3.2 + (index % 5) * 0.5}s`,
                          }}
                        />
                      ))}
                    </div>
                    {stages.map((item, index) => (
                      <div
                        key={item.id}
                        className={`purifier__layer ${active === index ? 'is-active' : ''} ${index < active ? 'is-passed' : ''}`}
                        style={{ top: `${17 + index * 15.2}%` }}
                      >
                        <span className="purifier__layer-disc" />
                        <span className="purifier__layer-tag">
                          0{index + 1} · {stages[index].short}
                        </span>
                      </div>
                    ))}
                    <div className="purifier__shine" />
                  </div>
                  <div className="purifier__spout" />
                  <div className="purifier__drip purifier__drip--a" />
                  <div className="purifier__drip purifier__drip--b" />
                </div>
                <div className="purifier__base" />
                <div className="purifier__reflection" />
              </div>
            </div>

            <div className="purify__nav" role="tablist" aria-label="Purification stages">
              {stages.map((item, index) => (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={active === index}
                  className={`purify__nav-item ${active === index ? 'is-active' : ''}`}
                  onClick={() => jumpToStage(index)}
                >
                  <span className="purify__nav-no">0{index + 1}</span>
                  <span className="purify__nav-name">{item.label}</span>
                  <span className="purify__nav-icon">
                    <StageIcon icon={item.icon} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="purify__footer">
            <p className="purify__disclaimer">Illustrative journey. Exact filter configuration depends on the model.</p>
            <div className="purify__progress" aria-hidden="true">
              <span ref={progressRef} className="purify__progress-fill" />
            </div>
            <button className="purify__next" onClick={() => jumpToStage((active + 1) % stages.length)}>
              {active === stages.length - 1 ? 'Start again' : 'Next stage'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
