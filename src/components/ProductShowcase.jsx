import { CATEGORY_PILLS, PRODUCTS, formatINR } from '../data/catalog';

export default function ProductShowcase({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  priceFilter,
  onPriceFilterChange,
  sortBy,
  onSortChange,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onOpenProduct3D,
  searchInputRef,
}) {
  const normalizedSearch = searchQuery.toLowerCase();

  let filtered = PRODUCTS.filter((p) => {
    if (activeCategory !== 'ALL' && p.category !== activeCategory) return false;
    if (
      normalizedSearch &&
      !p.name.toLowerCase().includes(normalizedSearch) &&
      !p.specs.toLowerCase().includes(normalizedSearch) &&
      !p.category.toLowerCase().includes(normalizedSearch)
    ) {
      return false;
    }
    if (priceFilter === 'under25k' && p.price >= 25000) return false;
    if (priceFilter === '25k-75k' && (p.price < 25000 || p.price > 75000)) return false;
    if (priceFilter === 'above75k' && p.price <= 75000) return false;
    return true;
  });

  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <section id="showcase" className="border-t border-outline-variant/30 bg-surface-container-lowest/50 py-section">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div>
            <span className="font-mono text-label-sm text-secondary uppercase">
              INTERACTIVE HARDWARE CATALOG
            </span>
            <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface mt-1">
              3D Product Showcase
            </h2>
          </div>

          {/* Search, Category & Sort Controls */}
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <div className="relative flex items-center w-full sm:w-64">
              <span
                className="material-symbols-outlined absolute left-3 text-outline text-[18px] pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                ref={searchInputRef}
                id="product-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search RTX 4090, i9, DDR5..."
                className="w-full pl-9 pr-3 py-2 rounded bg-surface-container border border-outline-variant/60 text-on-surface placeholder:text-outline font-body text-body-md focus:border-secondary-container focus:ring-1 focus:ring-secondary-container focus:outline-none"
              />
            </div>

            <select
              value={priceFilter}
              onChange={(e) => onPriceFilterChange(e.target.value)}
              aria-label="Filter by price range"
              className="px-3 py-2 rounded bg-surface-container border border-outline-variant/60 text-on-surface font-body text-body-md focus:border-secondary-container focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="all">All Prices (₹)</option>
              <option value="under25k">Under ₹25,000</option>
              <option value="25k-75k">₹25,000 – ₹75,000</option>
              <option value="above75k">Above ₹75,000</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Sort products"
              className="px-3 py-2 rounded bg-surface-container border border-outline-variant/60 text-on-surface font-body text-body-md focus:border-secondary-container focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-gutter-sm mb-gutter-xl">
          {CATEGORY_PILLS.map((pill) => {
            const isSelected = activeCategory === pill.key;
            return (
              <button
                key={pill.key}
                type="button"
                onClick={() => onSelectCategory(pill.key, false)}
                className={
                  isSelected
                    ? 'px-4 py-1.5 rounded-full bg-primary-container text-on-primary-container font-body text-label-lg transition-colors'
                    : 'px-4 py-1.5 rounded-full bg-surface-container text-on-surface-variant border border-outline-variant/40 hover:border-secondary-container font-body text-label-lg transition-colors'
                }
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {filtered.length === 0 ? (
            <div className="col-span-full py-12 text-center bg-surface-container rounded-xl border border-outline-variant/40">
              <p className="font-headline text-title-lg text-on-surface">No matching hardware found</p>
              <p className="font-body text-body-md text-on-surface-variant mt-1">
                Try clearing your search or switching category filters.
              </p>
            </div>
          ) : (
            filtered.map((p) => {
              const isWished = wishlist.includes(p.id);
              return (
                <article
                  key={p.id}
                  className="bg-surface-container/85 backdrop-blur-md border border-outline-variant/40 hover:border-secondary-container/70 rounded-lg overflow-hidden flex flex-col justify-between transition-colors duration-state-change"
                >
                  <div>
                    {/* Media + Badges */}
                    <div className="relative aspect-[4/3] bg-surface-container-lowest overflow-hidden">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-tertiary-container text-on-tertiary-container font-mono text-label-sm">
                          {p.discount}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenProduct3D(p.id)}
                          className="px-2.5 py-1 rounded-full bg-surface-container-lowest/90 border border-secondary-container/50 text-secondary font-mono text-label-sm inline-flex items-center gap-1 hover:bg-secondary-container hover:text-on-secondary-container transition-colors"
                        >
                          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                            3d_rotation
                          </span>
                          <span>3D</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(p.id)}
                          aria-label={`Toggle wishlist for ${p.name}`}
                          className={`w-8 h-8 rounded-full bg-surface-container-lowest/90 border border-outline-variant/50 flex items-center justify-center ${
                            isWished ? 'text-tertiary' : 'text-on-surface-variant'
                          } hover:text-secondary transition-colors`}
                        >
                          <span
                            className="material-symbols-outlined text-[18px]"
                            style={isWished ? { fontVariationSettings: "'FILL' 1" } : undefined}
                            aria-hidden="true"
                          >
                            favorite
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-xs">
                        <span className="font-mono text-label-sm text-secondary uppercase">
                          {p.category}
                        </span>
                        <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                          ★ {p.rating} ({p.reviews})
                        </span>
                      </div>
                      <h3 className="font-headline text-title-lg text-on-surface">{p.name}</h3>
                      <p className="font-body text-body-md text-on-surface-variant">{p.specs}</p>
                      <div className="flex items-baseline gap-gutter-sm pt-1">
                        <span className="font-mono text-headline-md text-on-surface tabular-nums">
                          {formatINR(p.price)}
                        </span>
                        <span className="font-mono text-label-sm text-outline line-through tabular-nums">
                          {formatINR(p.mrp)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-variant/30 flex items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => onAddToCart(p.id)}
                      className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-primary-container text-on-primary-container font-body text-label-lg hover:bg-electric-blue/90 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        shopping_cart
                      </span>
                      <span>Add to Cart</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenProduct3D(p.id)}
                      className="px-gutter-md py-2.5 rounded bg-surface-container-high text-on-surface border border-outline-variant/50 font-body text-label-lg hover:border-secondary-container/60 transition-colors"
                    >
                      View Details
                    </button>
                  </footer>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
