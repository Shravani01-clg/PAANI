import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BagIcon, CloseIcon, MinusIcon, PlusIcon } from './Icons';
import { useCart } from '../lib/cart';
import { formatINR, productById } from '../data/products';
import { lockScroll } from '../lib/scroll';

export function CartDrawer() {
  const { lines, isOpen, closeCart, setQuantity, removeItem, subtotal, count } = useCart();
  const navigate = useNavigate();
  const [notice, setNotice] = useState('');
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    lockScroll(isOpen);
    if (isOpen) {
      setNotice('');
      window.setTimeout(() => closeRef.current?.focus(), 120);
    }
    return () => lockScroll(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeCart]);

  const goShopping = () => {
    closeCart();
    window.setTimeout(() => navigate('/products'), 180);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cart-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <button className="cart-backdrop" onClick={closeCart} aria-label="Close shopping bag" tabIndex={-1} />
          <motion.aside
            className="cart"
            initial={{ x: '104%' }}
            animate={{ x: 0 }}
            exit={{ x: '104%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="cart__head">
              <div>
                <span className="eyebrow eyebrow--dark">Your selection</span>
                <h2 className="cart__title">
                  Shopping bag <span>{count > 0 ? `(${count})` : ''}</span>
                </h2>
              </div>
              <button ref={closeRef} className="icon-btn" onClick={closeCart} aria-label="Close shopping bag">
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="cart__empty">
                <div className="cart__empty-orb">
                  <BagIcon className="h-8 w-8" />
                </div>
                <h3>Your bag is waiting for a little clarity.</h3>
                <p>Explore CRYSTAL One in two considered finishes.</p>
                <button className="btn btn--dark" onClick={goShopping}>
                  Explore CRYSTAL One
                </button>
              </div>
            ) : (
              <>
                <div className="cart__lines">
                  {lines.map((line) => {
                    const product = productById(line.id);
                    if (!product) return null;
                    return (
                      <motion.article
                        className="cart-line"
                        key={line.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <div className="cart-line__img">
                          <img src={product.image} alt={`${product.name} in ${product.finish}`} loading="lazy" />
                        </div>
                        <div className="cart-line__body">
                          <div className="cart-line__top">
                            <div>
                              <h3>{product.name}</h3>
                              <p>{product.finish}</p>
                            </div>
                            <button
                              className="cart-line__remove"
                              onClick={() => removeItem(line.id)}
                              aria-label={`Remove ${product.name} in ${product.finish} from bag`}
                            >
                              Remove
                            </button>
                          </div>
                          <div className="cart-line__bottom">
                            <div className="qty" aria-label={`Quantity for ${product.name} ${product.finish}`}>
                              <button
                                onClick={() => setQuantity(line.id, line.quantity - 1)}
                                aria-label="Decrease quantity"
                              >
                                <MinusIcon className="h-3.5 w-3.5" />
                              </button>
                              <span aria-live="polite">{line.quantity}</span>
                              <button
                                onClick={() => setQuantity(line.id, line.quantity + 1)}
                                aria-label="Increase quantity"
                                disabled={line.quantity >= 9}
                              >
                                <PlusIcon className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <strong>{formatINR(product.price * line.quantity)}</strong>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>

                <div className="cart__foot">
                  <div className="cart__row">
                    <span>Subtotal</span>
                    <strong>{formatINR(subtotal)}</strong>
                  </div>
                  <p className="cart__note">Complimentary delivery and installation support included.</p>
                  <button
                    className="btn btn--cyan btn--wide"
                    onClick={() =>
                      setNotice('Checkout is not connected in this concept store. Your bag is saved on this device.')
                    }
                  >
                    Proceed to checkout
                  </button>
                  <AnimatePresence>
                    {notice && (
                      <motion.p
                        className="cart__notice"
                        role="status"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        {notice}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  <p className="cart__demo">Concept storefront · secure checkout integration pending</p>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
