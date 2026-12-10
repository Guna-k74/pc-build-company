export default function AboutSection() {
  return (
    <section id="about" className="border-t border-outline-variant/30 bg-surface-container-lowest/60 py-section">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-mono text-label-sm text-secondary uppercase">ENGINEERED IN INDIA</span>
          <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface">
            Precision Hardware, Zero Guesswork.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            NEXUS partners directly with Intel, AMD, NVIDIA, ASUS ROG, and Corsair to deliver factory-sealed flagship components across Bengaluru, Mumbai, Delhi NCR, and pan-India with anti-static armored packaging.
          </p>
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <div className="bg-surface-container/80 border border-outline-variant/40 rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <span className="material-symbols-outlined text-secondary text-[28px]" aria-hidden="true">
              view_in_ar
            </span>
            <h3 className="font-headline text-title-lg text-on-surface">Real-Time 3D</h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Inspect heatsink clearances and chassis proportions in 3D.
            </p>
          </div>
          <div className="bg-surface-container/80 border border-outline-variant/40 rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <span className="material-symbols-outlined text-secondary text-[28px]" aria-hidden="true">
              verified_user
            </span>
            <h3 className="font-headline text-title-lg text-on-surface">GST Invoicing</h3>
            <p className="font-body text-body-md text-on-surface-variant">
              100% authentic Indian warranty with instant GST input credit.
            </p>
          </div>
          <div className="bg-surface-container/80 border border-outline-variant/40 rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <span className="material-symbols-outlined text-secondary text-[28px]" aria-hidden="true">
              support_agent
            </span>
            <h3 className="font-headline text-title-lg text-on-surface">Architect Support</h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Talk to hardware engineers for BIOS &amp; thermal tuning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
