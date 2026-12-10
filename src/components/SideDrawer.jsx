import { useState } from 'react';
import { PRODUCTS, formatINR } from '../data/catalog';

export default function SideDrawer({
  isOpen,
  mode,
  cart,
  wishlist,
  couponApplied,
  onClose,
  onOpenCart,
  onAddToCart,
  onToggleWishlist,
  onUpdateQty,
  onApplyCoupon,
  onProceedToCheckout,
}) {
  const [couponCode, setCouponCode] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => {
    const prod = PRODUCTS.find((p) => p.id === item.id);
    return prod ? sum + prod.price * item.qty : sum;
  }, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-scrim/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-surface-container-low border-l border-outline-variant/50 h-full flex flex-col justify-between p-gutter-lg overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-gutter-md border-b border-outline-variant/30">
            <h2 className="font-headline text-headline-md text-on-surface">
              {mode === 'wishlist' ? 'Saved Wishlist' : 'Shopping Cart'}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="w-9 h-9 rounded bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div className="py-gutter-md flex flex-col gap-gutter-md">
            {mode === 'wishlist' ? (
              wishlist.length === 0 ? (
                <p className="font-body text-body-md text-on-surface-variant py-8 text-center">
                  Your wishlist is empty.
                </p>
              ) : (
                wishlist.map((id) => {
                  const p = PRODUCTS.find((x) => x.id === id);
                  if (!p) return null;
                  return (
                    <div
                      key={p.id}
                      className="flex gap-gutter-sm p-3 rounded-lg bg-surface-container border border-outline-variant/40"
                    >
                      <img src={p.image} alt={p.name} className="w-16 h-16 rounded object-cover" />
                      <div className="flex-1">
                        <p className="font-headline text-title-md text-on-surface">{p.name}</p>
                        <p className="font-mono text-label-sm text-secondary mt-0.5 tabular-nums">
                          {formatINR(p.price)}
                        </p>
                        <div className="flex gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => {
                              onAddToCart(p.id);
                              onOpenCart();
                            }}
                            className="px-2.5 py-1 rounded-sm bg-primary-container text-on-primary-container font-body text-label-sm"
                          >
                            Move to Cart
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleWishlist(p.id)}
                            className="px-2.5 py-1 rounded-sm bg-surface-container-high text-on-surface-variant font-body text-label-sm"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )
            ) : cart.length === 0 ? (
              <p className="font-body text-body-md text-on-surface-variant py-8 text-center">
                Your cart is empty.
              </p>
            ) : (
              cart.map((item) => {
                const p = PRODUCTS.find((x) => x.id === item.id);
                if (!p) return null;
                return (
                  <div
                    key={p.id}
                    className="flex gap-gutter-sm p-3 rounded-lg bg-surface-container border border-outline-variant/40"
                  >
                    <img src={p.image} alt={p.name} className="w-16 h-16 rounded object-cover" />
                    <div className="flex-1">
                      <p className="font-headline text-title-md text-on-surface">{p.name}</p>
                      <p className="font-mono text-label-sm text-secondary mt-0.5 tabular-nums">
                        {formatINR(p.price)}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center border border-outline-variant/50 rounded-sm bg-surface-container-lowest">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(p.id, -1)}
                            className="px-2 py-0.5 text-on-surface hover:text-secondary"
                          >
                            -
                          </button>
                          <span className="px-2.5 font-mono text-label-sm tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(p.id, 1)}
                            className="px-2 py-0.5 text-on-surface hover:text-secondary"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(p.id, -999)}
                          className="text-label-sm text-outline hover:text-error"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {mode === 'cart' && (
          <div className="border-t border-outline-variant/30 pt-gutter-md flex flex-col gap-gutter-md">
            {/* Coupon */}
            <div className="flex gap-gutter-xs">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Coupon: NEXUS10"
                className="flex-1 px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant/60 text-on-surface font-mono text-body-md focus:border-secondary-container focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              <button
                type="button"
                onClick={() => onApplyCoupon(couponCode)}
                className="px-4 py-2 rounded bg-surface-container-high border border-outline-variant/50 text-secondary font-body text-label-lg hover:border-secondary-container"
              >
                Apply
              </button>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex justify-between text-body-md text-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatINR(subtotal)}</span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-body-md text-success">
                  <span>Coupon (NEXUS10 - 10%)</span>
                  <span className="font-mono tabular-nums">-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-title-lg font-headline text-on-surface pt-1 border-t border-outline-variant/20">
                <span>Total (incl. GST)</span>
                <span className="font-mono text-secondary tabular-nums">{formatINR(total)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full py-3 rounded bg-primary-container text-on-primary-container font-body text-label-lg hover:bg-electric-blue/90 transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
