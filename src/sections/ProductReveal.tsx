import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from '../components/Icons';
import { scrollToId } from '../lib/scroll';

gsap.registerPlugin(ScrollTrigger);

const layerNotes = [
  { no: '01', title: 'Precision housing', note: 'Designed to sit quietly in the open.', pos: 'a' },
  { no: '02', title: 'Purification layers', note: 'Each one made for a specific job.', pos: 'b' },
  { no: '03', title: 'Halo indicator', note: 'A soft light. A clear status.', pos: 'c' },
];

const chapters = [
  { key: 'form', label: 'Form' },
  { key: 'layers', label: 'Layers' },
  { key: 'flow', label: 'Flow' },
];

export function ProductReveal() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const chapterRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (reduce) return;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    video.pause();
    let lastSeek = -1;
    let lastProgress = 0;

    const seekTo = (progress: number) => {
      lastProgress = progress;
      if (video.readyState < 1) return;
      const max = Math.max(0, (Number.isFinite(video.duration) ? video.duration : 10) - 0.08);
      const target = Math.min(max, 0.15 + progress * 9.35);
      if (Math.abs(target - lastSeek) > 0.015) {
        lastSeek = target;
        try {
          video.currentTime = target;
        } catch {
          // The browser may still be buffering. The next scroll event retries.
        }
      }
    };

    const onLoaded = () => {
      lastSeek = -1;
      seekTo(lastProgress);
    };
    video.addEventListener('loadedmetadata', onLoaded);

    const ctx = gsap.context(() => {
      const chromeRef = { current: null as HTMLSpanElement | null };
      chromeRef.current = section.querySelector('.reveal__chrome-fill');
      const timeline = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            seekTo(self.progress);
            const p = self.progress;
            const current = p < 0.21 ? -1 : p < 0.52 ? 0 : p < 0.75 ? 1 : 2;
            chapterRefs.current.forEach((element, index) => {
              element?.classList.toggle('is-on', index === current);
            });
            if (chromeRef.current) chromeRef.current.style.transform = `scaleX(${Math.max(0.02, p)})`;
          },
        },
      });

      gsap.set('.reveal__intro .reveal-line', { yPercent: 115, opacity: 0 });
      gsap.set('.reveal__beat-a', { autoAlpha: 0 });
      gsap.set('.reveal__beat-b', { autoAlpha: 0, y: 44 });
      gsap.set('.reveal__beat-c', { autoAlpha: 0, y: 44 });
      gsap.set('.reveal-note', { autoAlpha: 0, x: (index) => (index === 1 ? 30 : -30) });

      timeline
        .to('.reveal__intro .reveal-line', { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 0.1)
        .fromTo('.reveal__media', { scale: 1.12 }, { scale: 1, duration: 1.5, ease: 'power1.out' }, 0)
        .to('.reveal__intro', { autoAlpha: 0, y: -54, duration: 0.55 }, 1.62)
        .to('.reveal__intro', { autoAlpha: 0, duration: 0.08 })
        .fromTo('.reveal__beat-a', { autoAlpha: 0, y: 30, scale: 0.92 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45 }, 1.9)
        .to('.reveal-note', { autoAlpha: 1, x: 0, duration: 0.45, stagger: 0.1 }, 2.05)
        .to('.reveal-note', { autoAlpha: 0, x: (index) => (index === 1 ? 24 : -24), duration: 0.35, stagger: 0.05 }, 4.15)
        .to('.reveal__beat-a', { autoAlpha: 0, y: 24, scale: 1.06, duration: 0.4 }, 4.2)
        .fromTo('.reveal__beat-b', { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 4.55)
        .to('.reveal__beat-b', { autoAlpha: 0, y: -36, duration: 0.4 }, 6.05)
        .fromTo('.reveal__beat-c', { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 6.45)
        .to({}, { duration: 0.7 });
    }, section);

    return () => {
      video.removeEventListener('loadedmetadata', onLoaded);
      ctx.revert();
    };
  }, [reduce]);

  if (reduce) {
    return (
      <section id="technology" className="reveal-section reveal-section--static" aria-labelledby="reveal-title">
        <div className="reveal__sticky reveal__sticky--static">
          <img src="/images/hero-white.jpg" alt="CRYSTAL One purifier dispensing a glass of water" className="reveal__media" />
          <div className="reveal__shade" aria-hidden="true" />
          <div className="reveal__content reveal__content--static">
            <span className="eyebrow">03 — Introducing CRYSTAL</span>
            <h2 id="reveal-title" className="reveal__title">
              MEET YOUR WATER&apos;S
              <br />
              <em>NEW STANDARD.</em>
            </h2>
            <p className="reveal__sub">Advanced purification. Thoughtfully designed for everyday life.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="technology" ref={sectionRef} className="reveal-section" aria-labelledby="reveal-title">
      <div className="reveal__sticky">
        <video
          ref={videoRef}
          className="reveal__media"
          src="/videos/product-reveal.mp4"
          poster="/images/hero-dark.jpg"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="reveal__shade reveal__shade--top" aria-hidden="true" />
        <div className="reveal__shade reveal__shade--bottom" aria-hidden="true" />

        <div className="reveal__topline">
          <span className="eyebrow">03 — Introducing CRYSTAL</span>
          <span className="reveal__topline-note">Designed to be seen. Built to be felt.</span>
        </div>

        <div className="reveal__intro">
          <h2 id="reveal-title" className="reveal__title">
            <span className="reveal__line-mask">
              <span className="reveal-line">MEET YOUR WATER&apos;S</span>
            </span>
            <span className="reveal__line-mask">
              <span className="reveal-line reveal-line--accent">NEW STANDARD.</span>
            </span>
          </h2>
          <p className="reveal__sub">Advanced purification. Thoughtfully designed for everyday life.</p>
        </div>

        <div className="reveal__beat-a">
          <span className="eyebrow">Inside, layer by layer</span>
          <p className="reveal__big-script">
            Every layer
            <br />
            earns its place.
          </p>
        </div>

        {layerNotes.map((note) => (
          <div key={note.no} className={`reveal-note reveal-note--${note.pos}`}>
            <span className="reveal-note__no">{note.no}</span>
            <div>
              <h3>{note.title}</h3>
              <p>{note.note}</p>
            </div>
          </div>
        ))}

        <div className="reveal__beat-b">
          <span className="eyebrow">Form follows clarity</span>
          <p className="reveal__big-script">
            Thoughtfully designed.
            <br />
            <span>Obsessively purified.</span>
          </p>
        </div>

        <div className="reveal__beat-c">
          <span className="eyebrow">Ready when you are</span>
          <h3 className="reveal__beat-title">Pure, on demand.</h3>
          <p>A soft halo. An integrated outlet. A ritual made effortless.</p>
          <button className="btn btn--glass" onClick={() => scrollToId('purification')}>
            See how it works <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="reveal__chapters" aria-hidden="true">
          {chapters.map((chapter, index) => (
            <span
              key={chapter.key}
              ref={(element) => {
                chapterRefs.current[index] = element;
              }}
              className="reveal__chapter"
            >
              <i />
              {chapter.label}
            </span>
          ))}
        </div>

        <div className="reveal__chrome" aria-hidden="true">
          <span className="reveal__chrome-fill" />
        </div>

        <button className="reveal__scroll-cue" onClick={() => scrollToId('purification')} aria-label="Scroll to purification process">
          <ArrowDown className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
