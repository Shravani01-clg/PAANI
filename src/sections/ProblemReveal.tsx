import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown } from '../components/Icons';
import { ParticleCanvas } from '../components/ParticleCanvas';

gsap.registerPlugin(ScrollTrigger);

const labels = [
  {
    index: 'A',
    title: 'Sediments',
    note: 'Sand, silt and rust that can travel through old pipes.',
    className: 'problem-label--a',
  },
  {
    index: 'B',
    title: 'Dissolved impurities',
    note: 'Things that mix in completely and never settle out.',
    className: 'problem-label--b',
  },
  {
    index: 'C',
    title: 'Unwanted contaminants',
    note: 'Microscopic matter, far smaller than the eye can resolve.',
    className: 'problem-label--c',
  },
];

export function ProblemReveal() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.specimen',
        { scale: 0.62, y: 90, rotate: -6 },
        {
          scale: 1.04,
          y: -24,
          rotate: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.3,
          },
        },
      );
      gsap.fromTo(
        '.problem-label',
        { autoAlpha: 0, y: 26 },
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: '18% top',
            end: '55% top',
            scrub: 0.3,
          },
        },
      );
      gsap.to('.problem__headline', {
        y: -46,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      id="problem"
      ref={sectionRef}
      className={`problem ${reduce ? 'problem--static' : ''}`}
      aria-labelledby="problem-title"
    >
      <div ref={stageRef} className="problem__sticky">
        <ParticleCanvas
          className="problem__canvas"
          density={0.000075}
          maxParticles={80}
          palette={['#65e5ff', '#dff9ff', '#2e86ff', '#e6c68a']}
          connect
        />
        <div className="problem__aurora" aria-hidden="true" />
        <div className="problem__vignette" aria-hidden="true" />

        <div className="problem__inner">
          <div className="problem__headline">
            <span className="eyebrow">02 — The unseen</span>
            <h2 id="problem-title" className="problem__title">
              WHAT YOU
              <br />
              DON&apos;T SEE
              <br />
              <em>MATTERS THE MOST.</em>
            </h2>
            <p className="problem__copy">
              Not every impurity announces itself. Some drift as particles. Some dissolve completely. Some are
              simply too small to notice.
            </p>
          </div>

          <div className="specimen-wrap" aria-hidden="true">
            <div className="specimen">
              <div className="specimen__halo" />
              <div className="specimen__ring specimen__ring--outer" />
              <div className="specimen__ring specimen__ring--inner" />
              <div className="specimen__core">
                <img src="/images/microscope.jpg" alt="" loading="lazy" />
                <div className="specimen__tint" />
                <ParticleCanvas
                  className="specimen__particles"
                  density={0.0004}
                  maxParticles={36}
                  palette={['#b8f6ff', '#ffffff', '#58dcff']}
                />
                <div className="specimen__sheen" />
              </div>
              <span className="specimen__scale">FIG. 01 — 400×</span>
            </div>
          </div>

          <div className="problem-labels">
            {labels.map((label) => (
              <div key={label.index} className={`problem-label ${label.className}`}>
                <span className="problem-label__dot" aria-hidden="true" />
                <div className="problem-label__index">0{labels.indexOf(label) + 1}</div>
                <h3>{label.title}</h3>
                <p>{label.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="problem__foot">
          <span>Invisible by nature.</span>
          <span className="problem__foot-line" aria-hidden="true" />
          <span>Not invisible to CRYSTAL.</span>
          <Link to="/technology" className="problem__scroll" aria-label="Continue to meet CRYSTAL">
            <ArrowDown className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
