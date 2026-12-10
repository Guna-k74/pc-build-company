import { useState } from 'react';
import { formatINR } from '../data/catalog';

export default function CheckoutModal({ isOpen, totalAmount, onClose, onCompleteOrder }) {
  const [fullName, setFullName] = useState('Aarav Mehta');
  const [address, setAddress] = useState('42, 100 Feet Road, Indiranagar, Bengaluru 560038');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onCompleteOrder();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-scrim/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-surface-container-low border border-outline-variant/50 rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between border-b border-outline-variant/30 pb-gutter-sm">
          <h2 className="font-headline text-headline-md text-on-surface">Express Checkout</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded bg-surface-container-high flex items-center justify-center text-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <label className="flex flex-col gap-1">
            <span className="font-body text-label-lg text-on-surface">Full Name</span>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant/60 text-on-surface font-body text-body-md"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-body text-label-lg text-on-surface">
              Delivery Address (India)
            </span>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant/60 text-on-surface font-body text-body-md"
            />
          </label>
          <div className="flex items-center justify-between p-3 rounded bg-surface-container border border-outline-variant/40">
            <span className="font-body text-body-md text-on-surface-variant">Payable Amount</span>
            <span className="font-mono text-title-lg text-secondary tabular-nums">
              {formatINR(totalAmount)}
            </span>
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded bg-primary-container text-on-primary-container font-body text-label-lg hover:bg-electric-blue/90"
          >
            Confirm &amp; Place Order
          </button>
        </form>
      </div>
    </div>
  );
}
