import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { formatINR } from '../data/catalog';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!product || !container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / (container.clientHeight || 1),
      0.1,
      50
    );
    camera.position.set(2.4, 1.4, 2.8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const pLight = new THREE.PointLight(product.color, 2.2, 10);
    pLight.position.set(2, 3, 2);
    scene.add(pLight);

    let geo;
    if (product.shape === 'gpu') geo = new THREE.BoxGeometry(1.7, 0.45, 0.8);
    else if (product.shape === 'cpu') geo = new THREE.BoxGeometry(1.1, 0.18, 1.1);
    else if (product.shape === 'ram') geo = new THREE.BoxGeometry(1.4, 0.55, 0.25);
    else geo = new THREE.BoxGeometry(1.2, 1.2, 0.9);

    const mesh = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({ color: 0x1c1f2a, metalness: 0.75, roughness: 0.25 })
    );
    const edge = new THREE.LineSegments(
      new THREE.EdgesGeometry(geo),
      new THREE.LineBasicMaterial({ color: product.color })
    );
    const obj = new THREE.Group();
    obj.add(mesh, edge);
    scene.add(obj);

    let drag = false;
    let px = 0;

    const onPointerDown = (e) => {
      drag = true;
      px = e.clientX;
    };
    const onPointerUp = () => {
      drag = false;
    };
    const onPointerMove = (e) => {
      if (drag) {
        obj.rotation.y += (e.clientX - px) * 0.015;
        px = e.clientX;
      }
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointermove', onPointerMove);

    let animId;
    const loop = () => {
      animId = requestAnimationFrame(loop);
      if (!drag) obj.rotation.y += 0.008;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointermove', onPointerMove);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [product]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-scrim/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl bg-surface-container-low border border-outline-variant/50 rounded-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-outline-variant/30">
          <div>
            <span className="font-mono text-label-sm text-secondary uppercase">{product.category}</span>
            <h2 className="font-headline text-headline-md text-on-surface">{product.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-lg overflow-y-auto">
          <div className="flex flex-col gap-gutter-sm">
            <div
              ref={containerRef}
              className="w-full h-64 rounded-lg bg-surface-container-lowest border border-outline-variant/40 cursor-grab active:cursor-grabbing"
            />
            <span className="font-mono text-label-sm text-on-surface-variant text-center">
              Interactive 3D Component Preview • Drag to Rotate
            </span>
          </div>

          <div className="flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-baseline gap-gutter-sm">
                <span className="font-mono text-headline-lg text-on-surface tabular-nums">
                  {formatINR(product.price)}
                </span>
                <span className="font-mono text-body-md text-outline line-through tabular-nums">
                  {formatINR(product.mrp)}
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">{product.specs}</p>
              <div className="bg-surface-container rounded p-gutter-md flex flex-col gap-gutter-xs border border-outline-variant/30">
                {product.details.map((d) => (
                  <div key={d} className="font-mono text-label-sm text-on-surface-variant">
                    • {d}
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onAddToCart(product.id);
                onClose();
              }}
              className="w-full py-3 rounded bg-primary-container text-on-primary-container font-body text-label-lg hover:bg-electric-blue/90 transition-colors"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
