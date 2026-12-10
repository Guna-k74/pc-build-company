import { useState } from 'react';

export default function Header({
  cartCount,
  wishlistCount,
  onScrollToSearch,
  onOpenDrawer,
  onOpenAuth,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-surface-container-lowest/85 backdrop-blur-md border-b border-outline-variant/40">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        {/* Brand */}
        <a href="#hero" className="flex items-center gap-gutter-sm group focus-visible:outline-none">
          <div className="w-9 h-9 rounded bg-primary-container flex items-center justify-center border border-secondary-container/40">
            <span className="material-symbols-outlined text-on-primary-container text-[20px]" aria-hidden="true">
              deployed_code
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-on-surface tracking-tight leading-none">
              NEXUS
            </span>
            <span className="font-mono text-label-sm text-secondary leading-none mt-0.5">
              3D HARDWARE
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-gutter-lg" aria-label="Primary navigation">
          <a
            href="#hero"
            className="font-body text-label-lg text-secondary transition-colors duration-state-change"
          >
            Home
          </a>
          <a
            href="#showcase"
            className="font-body text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            Shop All
          </a>
          <a
            href="#categories"
            className="font-body text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            Categories
          </a>
          <a
            href="#builder"
            className="font-body text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            PC Builder
          </a>
          <a
            href="#about"
            className="font-body text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            About
          </a>
        </nav>

        {/* Global Actions */}
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onScrollToSearch}
            aria-label="Search products"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-high text-on-surface-variant border border-outline-variant/40 hover:text-secondary hover:border-secondary-container/60 transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              search
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawer('wishlist')}
            aria-label="Open wishlist"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-high text-on-surface-variant border border-outline-variant/40 hover:text-secondary hover:border-secondary-container/60 transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              favorite
            </span>
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-tertiary-container text-on-tertiary-container font-mono text-label-sm flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawer('cart')}
            aria-label="Open shopping cart"
            className="relative inline-flex items-center justify-center gap-gutter-xs px-3 h-10 rounded bg-surface-container-high text-on-surface border border-outline-variant/40 hover:border-secondary-container/60 transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px] text-secondary" aria-hidden="true">
              shopping_cart
            </span>
            <span className="hidden sm:inline font-body text-label-lg">Cart</span>
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-secondary-container text-on-secondary-container font-mono text-label-sm inline-flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenAuth}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-3.5 h-10 rounded bg-surface-container text-on-surface border border-outline-variant/50 hover:border-primary-container font-body text-label-lg transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              person
            </span>
            <span>Sign In</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-high text-on-surface border border-outline-variant/40"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-outline-variant/30 bg-surface-container-low px-gutter-md py-gutter-md flex flex-col gap-gutter-sm">
          <a href="#hero" onClick={closeMobile} className="py-2 font-body text-label-lg text-secondary">
            Home
          </a>
          <a href="#showcase" onClick={closeMobile} className="py-2 font-body text-label-lg text-on-surface">
            Shop All Products
          </a>
          <a href="#categories" onClick={closeMobile} className="py-2 font-body text-label-lg text-on-surface">
            Categories
          </a>
          <a href="#builder" onClick={closeMobile} className="py-2 font-body text-label-lg text-on-surface">
            PC Builder
          </a>
          <a href="#about" onClick={closeMobile} className="py-2 font-body text-label-lg text-on-surface">
            About NEXUS
          </a>
          <button
            type="button"
            onClick={() => {
              closeMobile();
              onOpenAuth();
            }}
            className="mt-2 py-2.5 px-gutter-md rounded bg-primary-container text-on-primary-container font-body text-label-lg text-left"
          >
            Sign In / Register
          </button>
        </div>
      )}
    </header>
  );
}
