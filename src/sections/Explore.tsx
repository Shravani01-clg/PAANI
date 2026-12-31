import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, SparkIcon } from '../components/Icons';
import { ParticleCanvas } from '../components/ParticleCanvas';

type Finding = {
  id: string;
  no: string;
  label: string;
  title: string;
  body: string;
  source: string;
  x: number;
  y: number;
  tone: string;
  hue: string;
  look: string;
};

const findings: Finding[] = [
  {
    id: 'sediment',
    no: '01',
    label: 'Sediment',
    title: 'Sand, silt and rust.',
    body: 'Fine particles can enter water as it travels through pipes and storage. They are often the first thing a sediment stage is designed to capture.',
    source: 'Old pipes · Storage tanks · Groundwater',
    x: 21,
    y: 31,
    tone: '#e7c58d',
    hue: 'hue-rotate(-35deg) saturate(0.7)',
    look: 'Tiny suspended specks',
  },
  {
    id: 'chlorine',
    no: '02',
    label: 'Chlorine & taste',
    title: 'The smell of disinfection.',
    body: 'Chlorine is commonly used to disinfect public water. Its taste and odour can linger, which is why activated carbon is often the next step.',
    source: 'Municipal treatment',
    x: 52,
    y: 20,
    tone: '#b8f0ff',
    hue: 'hue-rotate(15deg) saturate(0.9)',
    look: 'Dissolved in the water',
  },
  {
    id: 'hardness',
    no: '03',
    label: 'Hardness minerals',
    title: 'Calcium and magnesium.',
    body: 'Hard water carries dissolved minerals that can leave spots on glass and a chalky film on taps. They are not visible as particles in a glass.',
    source: 'Groundwater · Mineral-rich aquifers',
    x: 80,
    y: 35,
    tone: '#dfe9ef',
    hue: 'saturate(0.35) brightness(1.12)',
    look: 'Completely dissolved',
  },
  {
    id: 'microbes',
    no: '04',
    label: 'Microbes',
    title: 'Far too small to see.',
    body: 'Bacteria and other microorganisms can be present even in water that looks perfectly clear. A UV stage is designed to target them.',
    source: 'Natural water sources · Storage',
    x: 32,
    y: 74,
    tone: '#73e6ff',
    hue: 'hue-rotate(0deg) saturate(1.05)',
    look: 'Microscopic life',
  },
  {
    id: 'dissolved',
    no: '05',
    label: 'Dissolved solids',
    title: 'Salts and trace metals.',
    body: 'Dissolved salts and trace metals mix into water so completely that no filter screen can catch them. Reverse osmosis uses a semi-permeable membrane to help reduce them.',
    source: 'Groundwater · Industrial areas',
    x: 69,
    y: 73,
    tone: '#9ed8ff',
    hue: 'hue-rotate(35deg) saturate(0.9)',
    look: 'Ions in solution',
  },
];

const explorePalette = ['#74e9ff', '#ffffff', '#2e8cff', '#d6b37b'];
const fieldParticles = Array.from({ length: 16 }, (_, index) => ({
  left: `${8 + ((index * 43) % 84)}%`,
  top: `${8 + ((index * 61) % 82)}%`,
  size: `${3 + ((index * 7) % 8)}px`,
  delay: `${index * -0.6}s`,
  duration: `${3 + (index % 5) * 0.6}s`,
}));

export function Explore() {
  const navigate = useNavigate();
  const fieldRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [lens, setLens] = useState({ x: 50, y: 50 });
  const [dragging, setDragging] = useState(false);

  const active = findings.find((finding) => finding.id === activeId) ?? null;

  const inspectAt = (event: ReactPointerEvent<HTMLDivElement>) => {
    const field = fieldRef.current;
    if (!field) return;
    const rect = field.getBoundingClientRect();
    const x = Math.min(93, Math.max(7, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(91, Math.max(9, ((event.clientY - rect.top) / rect.height) * 100));
    setLens({ x, y });

    let nearest: Finding | null = null;
    let nearestDistance = 15;
    findings.forEach((finding) => {
      const distance = Math.hypot(finding.x - x, (finding.y - y) * 0.8);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = finding;
      }
    });
    setActiveId(nearest ? (nearest as Finding).id : null);
  };

  const selectFinding = (finding: Finding) => {
    setActiveId(finding.id);
    setLens({ x: finding.x, y: finding.y });
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('button')) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    inspectAt(event);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' && !dragging) return;
    const target = event.target as HTMLElement;
    if (target.closest('button')) return;
    inspectAt(event);
  };

  const stopDragging = () => setDragging(false);

  return (
    <section id="explore" className="explore" aria-labelledby="explore-title">
      <div className="explore__aurora" aria-hidden="true" />
      <ParticleCanvas
        className="explore__particles"
        density={0.00003}
        maxParticles={54}
        palette={explorePalette}
      />

      <div className="container explore__inner">
        <div className="explore__head">
          <div>
            <span className="eyebrow">07 — A closer look</span>
            <h2 id="explore-title" className="explore__title">
              EXPLORE WHAT&apos;S
              <br />
              <em>IN YOUR WATER.</em>
            </h2>
          </div>
          <div className="explore__intro">
            <p>
              Hover, drag or tap the lens across the sample. Meet the things that can hide in a perfectly clear
              glass.
            </p>
            <span className="explore__disclaimer">
              <SparkIcon className="h-4 w-4" /> An educational visual experience. This is not a water quality test.
            </span>
          </div>
        </div>

        <div className="explore__grid">
          <div
            ref={fieldRef}
            className={`explore-field ${dragging ? 'is-dragging' : ''}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={stopDragging}
            onPointerCancel={stopDragging}
            onPointerLeave={() => {
              if (!dragging) stopDragging();
            }}
            data-cursor="lens"
          >
            <div className="explore-field__water" aria-hidden="true">
              <span className="explore-field__swirl explore-field__swirl--a" />
              <span className="explore-field__swirl explore-field__swirl--b" />
              <span className="explore-field__grid" />
              <div className="explore-field__dust">
                {fieldParticles.map((particle, index) => (
                  <i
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
            </div>

            <div className="explore-field__label explore-field__label--tl">
              <span>Water sample</span>
              <strong>Illustrative only</strong>
            </div>
            <div className="explore-field__label explore-field__label--br">
              <span>Optical zoom</span>
              <strong>400×</strong>
            </div>

            {findings.map((finding) => (
              <button
                key={finding.id}
                type="button"
                className={`hotspot ${activeId === finding.id ? 'is-active' : ''}`}
                style={{ left: `${finding.x}%`, top: `${finding.y}%`, '--tone': finding.tone } as React.CSSProperties}
                onPointerEnter={(event) => {
                  if (event.pointerType !== 'touch') selectFinding(finding);
                }}
                onFocus={() => selectFinding(finding)}
                onClick={() => selectFinding(finding)}
                aria-label={`${finding.label}: ${finding.title}`}
                aria-pressed={activeId === finding.id}
              >
                <span className="hotspot__pulse" aria-hidden="true" />
                <span className="hotspot__no">{finding.no}</span>
                <span className="hotspot__name">{finding.label}</span>
              </button>
            ))}

            <div
              className={`explore-lens ${active ? 'has-finding' : ''} ${dragging ? 'is-dragging' : ''}`}
              style={
                {
                  left: `${lens.x}%`,
                  top: `${lens.y}%`,
                  '--tone': active?.tone ?? '#7de8ff',
                } as React.CSSProperties
              }
              aria-hidden="true"
            >
              <div className="explore-lens__visual" style={{ filter: active?.hue ?? 'none' }}>
                <img src="/images/microscope.jpg" alt="" loading="lazy" draggable={false} />
                <div className="explore-lens__tint" />
              </div>
              <div className="explore-lens__particles">
                {Array.from({ length: 12 }, (_, index) => (
                  <i
                    key={index}
                    style={{
                      left: `${10 + ((index * 47) % 80)}%`,
                      top: `${12 + ((index * 67) % 76)}%`,
                      width: `${3 + (index % 4) * 2}px`,
                      height: `${3 + (index % 4) * 2}px`,
                      animationDelay: `${index * -0.45}s`,
                    }}
                  />
                ))}
              </div>
              <div className="explore-lens__ring" />
              <div className="explore-lens__cross explore-lens__cross--x" />
              <div className="explore-lens__cross explore-lens__cross--y" />
              <AnimatePresence>
                {active && (
                  <motion.span
                    key={active.id}
                    className="explore-lens__tag"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    {active.look}
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="explore-lens__hint">{active ? 'Finding' : 'Move me'}</span>
            </div>

            <div className="explore-field__hint" aria-hidden="true">
              <span className="explore-field__hint-dot" />
              Hover or drag across the sample
            </div>
          </div>

          <aside className="explore-panel" aria-live="polite">
            <div className="explore-panel__top">
              <span className="explore-panel__count">
                {active ? active.no : '00'} <i>/ 05</i>
              </span>
              <span className="explore-panel__badge">Field notes</span>
            </div>

            <AnimatePresence mode="wait">
              {active ? (
                <motion.div
                  key={active.id}
                  className="explore-panel__body"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="explore-panel__label" style={{ color: active.tone }}>
                    {active.label}
                  </span>
                  <h3>{active.title}</h3>
                  <p>{active.body}</p>
                  <div className="explore-panel__source">
                    <small>Often comes from</small>
                    <strong>{active.source}</strong>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  className="explore-panel__body"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="explore-panel__label">Your turn</span>
                  <h3>Not everything is visible.</h3>
                  <p>
                    A glass can look clear and still hold things you cannot see. Move the lens over a marker to
                    learn what each one is — and where it usually comes from.
                  </p>
                  <div className="explore-panel__source">
                    <small>Try this</small>
                    <strong>Drag the lens across the sample</strong>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="explore-panel__tabs" role="group" aria-label="Water quality topics">
              {findings.map((finding) => (
                <button
                  key={finding.id}
                  type="button"
                  className={`explore-tab ${activeId === finding.id ? 'is-active' : ''}`}
                  onClick={() => (activeId === finding.id ? setActiveId(null) : selectFinding(finding))}
                  aria-pressed={activeId === finding.id}
                >
                  <span style={{ background: finding.tone }} />
                  {finding.label}
                </button>
              ))}
            </div>

            <button className="explore-panel__cta" onClick={() => navigate('/purification')}>
              See how CRYSTAL takes each one on <ArrowUpRight className="h-4 w-4" />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
