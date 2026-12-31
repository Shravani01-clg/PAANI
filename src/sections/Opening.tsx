import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { ArrowDown } from '../components/Icons';

gsap.registerPlugin(ScrollTrigger);

const lensParticles = Array.from({ length: 18 }, (_, index) => ({
  left: `${(index * 37 + 11) % 92 + 4}%`,
  top: `${(index * 53 + 7) % 88 + 5}%`,
  size: `${4 + ((index * 7) % 9)}px`,
  delay: `${(index % 6) * -0.7}s`,
  duration: `${3.4 + (index % 5) * 0.65}s`,
}));

export function Opening() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const lensInnerRef = useRef<HTMLDivElement>(null);
  const textARef = useRef<HTMLDivElement>(null);
  const textBRef = useRef<HTMLDivElement>(null);
  const textCRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduce) return;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    video.pause();
    let lastSeek = -1;

    const seekTo = (progress: number) => {
      if (video.readyState < 1) return;
      const max = Math.max(0, (Number.isFinite(video.duration) ? video.duration : 10) - 0.06);
      const target = Math.min(max, progress * 9.55);
      if (Math.abs(target - lastSeek) > 0.015) {
        lastSeek = target;
        try {
          video.currentTime = target;
        } catch {
          // Ignore seeks before the browser has enough data.
        }
      }
    };

    const ctx = gsap.context(() => {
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
            if (railRef.current) railRef.current.style.transform = `scaleY(${self.progress})`;
            if (frameRef.current) {
              const frame = Math.round(self.progress * 9.55 * 24);
              frameRef.current.textContent = `00:${String(Math.round(self.progress * 9.55)).padStart(2, '0')} / 00:10`;
              frameRef.current.dataset.frame = String(frame);
            }
          },
        },
      });

      gsap.set(lensInnerRef.current, { autoAlpha: 0, scale: 0.42 });
      gsap.set(textBRef.current, { autoAlpha: 0, y: 64 });
      gsap.set(textCRef.current, { autoAlpha: 0, y: 64 });

      timeline
        .to(hintRef.current, { autoAlpha: 0, y: -14, duration: 0.28 }, 0.12)
        .to(lensInnerRef.current, { autoAlpha: 1, scale: 1, duration: 0.72 }, 0.5)
        .to(textARef.current, { autoAlpha: 0, y: -70, filter: 'blur(8px)', duration: 0.5 }, 1.62)
        .to(lensInnerRef.current, { scale: 1.18, duration: 0.8 }, 1.72)
        .fromTo(
          textBRef.current,
          { autoAlpha: 0, y: 64 },
          { autoAlpha: 1, y: 0, duration: 0.66 },
          1.96,
        )
        .to(textBRef.current, { autoAlpha: 0, y: -56, filter: 'blur(8px)', duration: 0.5 }, 3.34)
        .to(lensInnerRef.current, { autoAlpha: 0, scale: 0.68, duration: 0.45 }, 3.42)
        .fromTo(
          textCRef.current,
          { autoAlpha: 0, y: 64 },
          { autoAlpha: 1, y: 0, duration: 0.66 },
          3.62,
        )
        .to({}, { duration: 0.55 });
    }, section);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    const sticky = stickyRef.current;
    const lens = lensRef.current;
    if (!sticky || !lens) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = sticky.getBoundingClientRect();
      const x = Math.min(Math.max(event.clientX - rect.left, rect.width * 0.18), rect.width * 0.82);
      const y = Math.min(Math.max(event.clientY - rect.top, rect.height * 0.2), rect.height * 0.78);
      lens.style.left = `${x}px`;
      lens.style.top = `${y}px`;
    };
    const onLeave = () => {
      lens.style.left = '50%';
      lens.style.top = '47%';
    };
    sticky.addEventListener('pointermove', onMove, { passive: true });
    sticky.addEventListener('pointerleave', onLeave);
    return () => {
      sticky.removeEventListener('pointermove', onMove);
      sticky.removeEventListener('pointerleave', onLeave);
    };
  }, [reduce]);

  if (reduce) {
    return (
      <section id="home" className="opening opening--static" aria-label="Looks clear. Is it really?">
        <div className="opening__sticky">
          <video
            className="opening__video"
            src="/videos/opening-tap.mp4"
            poster="/images/tap-pour.jpg"
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          <div className="opening__shade" aria-hidden="true" />
          <div className="opening__content opening__content--static">
            <span className="eyebrow">01 — Look closer</span>
            <h1 className="opening__headline">
              LOOKS CLEAR.
              <br />
              <em>IS IT REALLY?</em>
            </h1>
            <p className="opening__lede">Your eyes can&apos;t see everything. Scroll to meet the standard you can.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="home" ref={sectionRef} className="opening" aria-label="Looks clear. Is it really?">
      <div ref={stickyRef} className="opening__sticky" data-cursor="lens">
        <video
          ref={videoRef}
          className="opening__video"
          src="/videos/opening-tap.mp4"
          poster="/images/tap-pour.jpg"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="opening__shade" aria-hidden="true" />
        <div className="opening__grain" aria-hidden="true" />

        <div className="opening__topline">
          <span className="eyebrow">01 — Look closer</span>
          <span className="opening__time" ref={frameRef}>
            00:00 / 00:10
          </span>
        </div>

        <div ref={textARef} className="opening__content opening__content--a">
          <h1 className="opening__headline">
            LOOKS CLEAR.
            <br />
            <em>IS IT REALLY?</em>
          </h1>
          <p className="opening__lede">
            A glass of water can look perfectly innocent. Scroll to look a little closer.
          </p>
        </div>

        <div ref={textBRef} className="opening__content opening__content--b">
          <span className="eyebrow">Inside every clear drop</span>
          <h2 className="opening__headline opening__headline--mid">
            Your eyes
            <br />
            can&apos;t see
            <br />
            <em>everything.</em>
          </h2>
          <p className="opening__lede opening__lede--right">
            Move your cursor. The glass is only the beginning.
          </p>
        </div>

        <div ref={textCRef} className="opening__content opening__content--c">
          <span className="eyebrow">A different scale</span>
          <h2 className="opening__headline opening__headline--mid">
            What if the problem
            <br />
            is <em>smaller</em> than you think?
          </h2>
          <p className="opening__lede">Keep scrolling. You are about to see what clarity really takes.</p>
        </div>

        <div ref={lensRef} className="lens" aria-hidden="true">
          <div ref={lensInnerRef} className="lens__inner">
            <div className="lens__handle" />
            <div className="lens__glass">
              <div className="lens__microbe" />
              <div className="lens__tint" />
              <div className="lens__particles">
                {lensParticles.map((particle, index) => (
                  <span
                    key={index}
                    style={{
                      left: particle.left,
                      top: particle.top,
                      width: particle.size,
                      height: particle.size,
                      animationDelay: particle.delay,
                      animationDuration: particle.duration,
                    }}
                  />
                ))}
              </div>
              <span className="lens__tag">400× closer</span>
              <div className="lens__shine" />
            </div>
          </div>
        </div>

        <div ref={hintRef} className="opening__hint">
          <span className="opening__hint-line" aria-hidden="true" />
          <span>Scroll to look closer</span>
          <ArrowDown className="h-4 w-4" />
        </div>

        <div className="opening__rail" aria-hidden="true">
          <span className="opening__rail-track">
            <span ref={railRef} className="opening__rail-fill" />
          </span>
          <span>01 / 09</span>
        </div>
      </div>
    </section>
  );
}
