import { useState } from 'react';

export default function AuthModal({ isOpen, onClose, onSignedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSignedIn();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-scrim/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-surface-container-low border border-outline-variant/50 rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between border-b border-outline-variant/30 pb-gutter-sm">
          <h2 className="font-headline text-headline-md text-on-surface">Sign In to NEXUS</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in"
            className="w-9 h-9 rounded bg-surface-container-high flex items-center justify-center text-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <label className="flex flex-col gap-1">
            <span className="font-body text-label-lg text-on-surface">Email Address</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="builder@nexus-hardware.in"
              className="px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant/60 text-on-surface font-body text-body-md"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-body text-label-lg text-on-surface">Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant/60 text-on-surface font-body text-body-md"
            />
          </label>
          <button
            type="submit"
            className="w-full py-3 rounded bg-primary-container text-on-primary-container font-body text-label-lg hover:bg-electric-blue/90"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
