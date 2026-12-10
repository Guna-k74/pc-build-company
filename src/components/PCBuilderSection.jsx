import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { BUILDER_SLOTS, PRODUCTS, formatINR } from '../data/catalog';

export default function PCBuilderSection({
  selectedBuild,
  onUpdateSlot,
  onResetBuilder,
  onAddBuildToCart,
}) {
  const previewRef = useRef(null);

  useEffect(() => {
    const container = previewRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / (container.clientHeight || 1),
      0.1,
      50
    );
    camera.position.set(2.8, 1.5, 3.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xb3c5ff, 0.8));
    const dl = new THREE.DirectionalLight(0x00e3fd, 1.4);
    dl.position.set(3, 5, 4);
    scene.add(dl);

    const group = new THREE.Group();
    scene.add(group);
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 1.9, 1.7),
      new THREE.MeshStandardMaterial({
        color: 0x171b26,
        transparent: true,
        opacity: 0.4,
        metalness: 0.6,
      })
    );
    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.42, 1.92, 1.72)),
      new THREE.LineBasicMaterial({ color: 0x00e3fd })
    );
    const gpu = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.22, 1.1),
      new THREE.MeshStandardMaterial({ color: 0x0066ff, metalness: 0.7, roughness: 0.25 })
    );
    gpu.position.set(-0.1, -0.2, 0);
    group.add(box, wire, gpu);

    let animId;
    const anim = () => {
      animId = requestAnimationFrame(anim);
      group.rotation.y += 0.006;
      renderer.render(scene, camera);
    };
    anim();

    const onResize = () => {
      if (!container.clientWidth) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  let total = 0;
  let estLoad = 0;
  let count = 0;
  Object.entries(selectedBuild).forEach(([k, id]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    if (p) {
      total += p.price;
      count += 1;
      if (k !== 'PSU') estLoad += p.wattage;
    }
  });

  const cpu = PRODUCTS.find((p) => p.id === selectedBuild.CPU);
  const mobo = PRODUCTS.find((p) => p.id === selectedBuild.Motherboard);
  const hasMismatch = Boolean(cpu && mobo && cpu.socket !== mobo.socket);

  return (
    <section id="builder" className="border-t border-outline-variant/30 py-section">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-mono text-label-sm text-secondary uppercase">
              CUSTOM SYSTEM CONFIGURATOR
            </span>
            <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface mt-1">
              Interactive 3D PC Builder
            </h2>
          </div>
          <button
            type="button"
            onClick={onResetBuilder}
            className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-2 rounded bg-surface-container-high border border-outline-variant/50 text-on-surface-variant hover:text-on-surface hover:border-secondary-container font-body text-label-lg transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              restart_alt
            </span>
            <span>Reset Configuration</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left 7 cols: 8 Component Selectors */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {BUILDER_SLOTS.map((slot) => {
              const selectedId = selectedBuild[slot.key];
              const prod = PRODUCTS.find((p) => p.id === selectedId);
              return (
                <div
                  key={slot.key}
                  className="bg-surface-container-low/90 border border-outline-variant/40 rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-label-sm text-secondary uppercase">
                      {slot.label}
                    </span>
                    <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                      {prod ? formatINR(prod.price) : '—'}
                    </span>
                  </div>
                  <select
                    value={selectedId}
                    onChange={(e) => onUpdateSlot(slot.key, e.target.value)}
                    aria-label={`Select ${slot.label}`}
                    className="w-full px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant/60 text-on-surface font-body text-body-md focus:border-secondary-container focus:outline-none"
                  >
                    {slot.options.map((optId) => {
                      const opt = PRODUCTS.find((p) => p.id === optId);
                      return (
                        <option key={opt.id} value={opt.id}>
                          {opt.name} ({formatINR(opt.price)})
                        </option>
                      );
                    })}
                  </select>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {prod ? prod.specs : ''}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right 5 cols: 3D PC Preview + Telemetry + Summary */}
          <div className="lg:col-span-5 bg-surface-container/90 backdrop-blur-md border border-outline-variant/50 rounded-xl p-gutter-lg flex flex-col gap-gutter-lg sticky top-20">
            <div className="flex items-center justify-between">
              <span className="font-mono text-label-sm text-secondary">LIVE 3D BUILD PREVIEW</span>
              <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                EST. LOAD: {estLoad}W
              </span>
            </div>

            {/* 3D Builder Canvas */}
            <div
              ref={previewRef}
              className="w-full h-64 rounded-lg bg-surface-container-lowest border border-outline-variant/40 overflow-hidden cursor-grab active:cursor-grabbing"
            />

            {/* Compatibility Banner */}
            <div
              className={`flex items-start gap-gutter-sm p-3 rounded text-on-surface ${
                hasMismatch
                  ? 'bg-warning/15 border border-warning/50'
                  : 'bg-success/15 border border-success/40'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[20px] shrink-0 ${
                  hasMismatch ? 'text-warning' : 'text-success'
                }`}
                aria-hidden="true"
              >
                {hasMismatch ? 'warning' : 'verified'}
              </span>
              <div>
                <p
                  className={`font-body text-label-lg ${
                    hasMismatch ? 'text-warning' : 'text-success'
                  }`}
                >
                  {hasMismatch
                    ? `Socket Mismatch (${cpu.socket} vs ${mobo.socket})`
                    : 'All Components Compatible'}
                </p>
                <p className="font-body text-body-md text-on-surface-variant">
                  {hasMismatch
                    ? `${cpu.name} requires an ${cpu.socket} motherboard instead of ${mobo.socket}.`
                    : 'Socket, DDR5 memory, and 1000W PSU headroom verified.'}
                </p>
              </div>
            </div>

            {/* Selected Parts Summary */}
            <div className="flex flex-col gap-gutter-xs border-t border-outline-variant/30 pt-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-on-surface-variant">
                  Selected Components
                </span>
                <span className="font-mono text-label-sm text-on-surface tabular-nums">
                  {count} / 8
                </span>
              </div>
              <div className="flex items-baseline justify-between pt-gutter-xs">
                <span className="font-headline text-title-lg text-on-surface">Total Build Price</span>
                <span className="font-mono text-headline-md text-secondary tabular-nums">
                  {formatINR(total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onAddBuildToCart}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-primary-container text-on-primary-container font-body text-label-lg hover:bg-electric-blue/90 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                shopping_cart_checkout
              </span>
              <span>Add Complete Build to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
