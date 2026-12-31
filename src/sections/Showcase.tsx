import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUpRight, CheckIcon, DragIcon, ShieldIcon } from '../components/Icons';
import { productFacts, products, formatINR, type FinishId, type Product } from '../data/products';
import { useCart } from '../lib/cart';

export function Showcase() {
  const reduce = useReducedMotion();
  const { addItem, openCart } = useCart();
  const [selected, setSelected] = useState<FinishId>('arctic');
  const [added, setAdded] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [hoverTilt, setHoverTilt] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ startX: 0, startRotation: 0, moved: false });
  const addedTimer = useRef<number | null>(null);

  const product = products.find((item) => item.id === selected) ?? products[0];
  const savings = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  useEffect(
    () => () => {
      if (addedTimer.current) window.clearTimeout(addedTimer.current);
    },
    [],
  );

  const addToCart = (item: Product, open = false) => {
    addItem(item.id);
    if (addedTimer.current) window.clearTimeout(addedTimer.current);
    setAdded(true);
    addedTimer.current = window.setTimeout(() => setAdded(false), 1800);
    if (open) openCart();
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { startX: event.clientX, startRotation: rotation, moved: false };
    setDragging(true);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (dragRef.current.moved || dragging) {
      const delta = event.clientX - dragRef.current.startX;
      if (Math.abs(delta) > 2) dragRef.current.moved = true;
      setRotation(Math.max(-24, Math.min(24, dragRef.current.startRotation + delta * 0.22)));
      return;
    }
    if (reduce) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setHoverTilt({ x: py * -8, y: px * 10 });
  };

  const endDrag = () => {
    setDragging(false);
  };

  const resetView = () => {
    if (!dragging) {
      setRotation(0);
      setHoverTilt({ x: 0, y: 0 });
    }
  };

  const tiltX = hoverTilt.x;
  const tiltY = dragging ? rotation : rotation + hoverTilt.y;

  return (
    <section id="products" className="showcase" aria-labelledby="showcase-title">
      <div className="showcase__bg" aria-hidden="true">
        <span className="showcase__orb showcase__orb--a" />
        <span className="showcase__orb showcase__orb--b" />
        <span className="showcase__grid-lines" />
      </div>

      <div className="container showcase__inner">
        <div className="showcase__head">
          <div>
            <span className="eyebrow eyebrow--ink">06 — The collection</span>
            <h2 id="showcase-title" className="showcase__title">
              CRYSTAL <em>One.</em>
            </h2>
          </div>
          <p className="showcase__intro">
            One purifier. Two considered finishes. A daily ritual that feels as good as it tastes.
          </p>
        </div>

        <div className="showcase__grid">
          <div
            ref={stageRef}
            className={`stage ${dragging ? 'is-dragging' : ''}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={() => {
              endDrag();
              if (!dragging) setHoverTilt({ x: 0, y: 0 });
            }}
            onDoubleClick={resetView}
            data-cursor="drag"
            role="group"
            aria-label="Interactive product view. Drag left or right to turn CRYSTAL One."
          >
            <div className="stage__ambient" style={{ background: product.glow }} aria-hidden="true" />
            <div className="stage__rings" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className="stage__portal">
              <div className="stage__portal-back" aria-hidden="true" />
              <motion.div
                className="stage__tilt"
                style={{ transform: `perspective(1300px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)` }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={product.id}
                    src={product.image}
                    alt={`${product.name} in ${product.finish}, dispensing a glass of water`}
                    className={`stage__img stage__img--${product.id}`}
                    draggable={false}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1.04 }}
                    exit={{ opacity: 0, scale: 1.01 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                <div className="stage__glass-sheen" aria-hidden="true" />
              </motion.div>
              <div className="stage__portal-border" aria-hidden="true" />
            </div>

            <div className="stage__floor" aria-hidden="true" />

            <div className="stage__chip stage__chip--a">
              <span className="stage__chip-dot" />
              <div>
                <small>01</small>
                <strong>Halo indicator</strong>
              </div>
            </div>
            <div className="stage__chip stage__chip--b">
              <span className="stage__chip-dot" />
              <div>
                <small>02</small>
                <strong>Integrated outlet</strong>
              </div>
            </div>

            <button
              type="button"
              className="stage__drag"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => setRotation((value) => (value === 0 ? -16 : value === -16 ? 16 : 0))}
              aria-label="Turn product view"
            >
              <DragIcon className="h-4 w-4" />
              <span>Drag to turn</span>
              <b>3D</b>
            </button>

            <div className="stage__swatches" role="group" aria-label="Quick finish switch">
              {products.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`stage__swatch ${selected === item.id ? 'is-active' : ''}`}
                  style={{ background: item.swatch, borderColor: item.swatchRing }}
                  onClick={() => setSelected(item.id)}
                  onPointerDown={(event) => event.stopPropagation()}
                  aria-label={`Show ${item.name} in ${item.finish}`}
                  aria-pressed={selected === item.id}
                />
              ))}
            </div>
          </div>

          <div className="buy">
            <div className="buy__top">
              <span className="buy__label">CRYSTAL ONE · COUNTERTOP PURIFIER</span>
              <AnimatePresence mode="wait">
                <motion.h3
                  key={product.finish}
                  className="buy__finish"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32 }}
                >
                  {product.finish}
                </motion.h3>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.p
                  key={product.tagline}
                  className="buy__tagline"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                >
                  {product.tagline}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="buy__price-row">
              <AnimatePresence mode="wait">
                <motion.strong
                  key={product.price}
                  className="buy__price"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {formatINR(product.price)}
                </motion.strong>
              </AnimatePresence>
              <div className="buy__price-meta">
                <span className="buy__mrp">{formatINR(product.mrp)}</span>
                <span className="buy__save">Save {savings}%</span>
              </div>
            </div>
            <p className="buy__tax">Launch price · concept storefront</p>

            <fieldset className="buy__variants">
              <legend>Choose your finish</legend>
              <div className="buy__variant-list">
                {products.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`variant ${selected === item.id ? 'is-active' : ''}`}
                    onClick={() => setSelected(item.id)}
                    aria-pressed={selected === item.id}
                  >
                    <span
                      className="variant__swatch"
                      style={{ background: item.swatch, boxShadow: `inset 0 0 0 1px ${item.swatchRing}` }}
                    />
                    <span className="variant__text">
                      <strong>{item.finish}</strong>
                      <small>{formatINR(item.price)}</small>
                    </span>
                    <span className="variant__check" aria-hidden="true">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="buy__specs">
              <div className="buy__specs-head">
                <h4>Good to know</h4>
                <span>Product facts</span>
              </div>
              <dl>
                {productFacts.map((fact) => (
                  <div key={fact.label} className="buy__spec">
                    <dt>{fact.label}</dt>
                    <dd>{fact.label === 'Finish' ? product.finish : fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="buy__cta">
              <button className="btn btn--dark btn--grow" onClick={() => addToCart(product, false)}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={added ? 'added' : 'add'}
                    className="btn__inner"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {added ? (
                      <>
                        <CheckIcon className="h-4 w-4" /> Added to bag
                      </>
                    ) : (
                      'Add to cart'
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
              <button className="btn btn--outline-dark btn--grow" onClick={() => addToCart(product, true)}>
                <span className="btn__inner">
                  Buy now <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </div>
            <p className="buy__status" aria-live="polite">
              {added ? `${product.name} in ${product.finish} is in your bag.` : ''}
            </p>

            <div className="buy__assurance">
              <div>
                <ShieldIcon className="h-5 w-5" />
                <span>
                  <strong>2-year warranty</strong>
                  <small>Coverage for manufacturing defects.</small>
                </span>
              </div>
              <p>Complimentary delivery and installation support included.</p>
            </div>
            <p className="buy__fineprint">
              Concept pricing and specifications are indicative and subject to confirmation at launch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
