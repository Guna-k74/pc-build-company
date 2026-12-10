export default function Footer({ onOpenDrawer, onOpenAuth }) {
  return (
    <footer className="border-t border-outline-variant/30 bg-surface-container-lowest py-12">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 md:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-headline text-title-lg text-on-surface">NEXUS 3D HARDWARE</span>
          <p className="font-body text-body-md text-on-surface-variant">
            Flagship PC components, custom liquid-cooled workstations, and interactive 3D hardware configurator.
          </p>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm text-secondary mb-1">STOREFRONT</span>
          <a href="#showcase" className="font-body text-body-md text-on-surface-variant hover:text-on-surface">
            All Components
          </a>
          <a href="#categories" className="font-body text-body-md text-on-surface-variant hover:text-on-surface">
            Categories
          </a>
          <a href="#builder" className="font-body text-body-md text-on-surface-variant hover:text-on-surface">
            3D PC Builder
          </a>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm text-secondary mb-1">ACCOUNT &amp; ORDERS</span>
          <button
            type="button"
            onClick={() => onOpenDrawer('cart')}
            className="text-left font-body text-body-md text-on-surface-variant hover:text-on-surface"
          >
            Shopping Cart
          </button>
          <button
            type="button"
            onClick={() => onOpenDrawer('wishlist')}
            className="text-left font-body text-body-md text-on-surface-variant hover:text-on-surface"
          >
            Saved Wishlist
          </button>
          <button
            type="button"
            onClick={onOpenAuth}
            className="text-left font-body text-body-md text-on-surface-variant hover:text-on-surface"
          >
            Sign In / Register
          </button>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm text-secondary mb-1">CONTACT INDIA HQ</span>
          <p className="font-body text-body-md text-on-surface-variant">
            Indiranagar, Bengaluru 560038
          </p>
          <p className="font-mono text-label-sm text-on-surface-variant">
            support@nexus-hardware.in
          </p>
        </div>
      </div>
    </footer>
  );
}
