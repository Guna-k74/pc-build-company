import { CATEGORIES } from '../data/catalog';

export default function CategoriesSection({ onSelectCategory }) {
  return (
    <section id="categories" className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
        <div>
          <span className="font-mono text-label-sm text-secondary uppercase">HARDWARE ARCHITECTURE</span>
          <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface mt-1">
            Shop by Category
          </h2>
        </div>
        <p className="font-body text-body-md text-on-surface-variant max-w-md">
          Select a subsystem to filter the 3D hardware catalog below.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => onSelectCategory(cat.key)}
            className="group text-left bg-surface-container-low/90 border border-outline-variant/40 hover:border-secondary-container rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change"
          >
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded bg-surface-container-high border border-outline-variant/40 flex items-center justify-center text-secondary group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  {cat.icon}
                </span>
              </div>
              <span
                className="material-symbols-outlined text-outline group-hover:text-secondary transition-colors"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </div>
            <div>
              <h3 className="font-headline text-title-lg text-on-surface group-hover:text-secondary transition-colors">
                {cat.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant mt-1">{cat.description}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
