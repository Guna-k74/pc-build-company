import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function HeroSection() {
  const particlesRef = useRef(null);
  const rigContainerRef = useRef(null);
  const rigControlRef = useRef({
    exploded: false,
    zoom: 5.4,
    rig: null,
  });

  const [isExploded, setIsExploded] = useState(false);

  // Sync React state into ref read by Three.js animation loop
  useEffect(() => {
    rigControlRef.current.exploded = isExploded;
  }, [isExploded]);

  // Particle Background Canvas
  useEffect(() => {
    const canvas = particlesRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const dots = Array.from({ length: 45 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.6,
    }));

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(0, 227, 253, 0.45)';
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Three.js Interactive Gaming PC Viewport
  useEffect(() => {
    const container = rigContainerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / (container.clientHeight || 1),
      0.1,
      100
    );
    camera.position.set(3.4, 2.0, 4.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0x8aa8ff, 0.7));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(5, 8, 5);
    scene.add(keyLight);

    const cyanLight = new THREE.PointLight(0x00e3fd, 2.2, 12);
    cyanLight.position.set(-2.5, 1.5, 2.5);
    scene.add(cyanLight);

    const blueLight = new THREE.PointLight(0x0066ff, 2.0, 12);
    blueLight.position.set(2.5, -1.5, -2.0);
    scene.add(blueLight);

    // PC Chassis Group
    const heroRig = new THREE.Group();
    scene.add(heroRig);
    rigControlRef.current.rig = heroRig;

    const darkMetal = new THREE.MeshStandardMaterial({
      color: 0x171b26,
      metalness: 0.7,
      roughness: 0.3,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0a0e18,
      transparent: true,
      opacity: 0.28,
      roughness: 0.1,
      metalness: 0.2,
    });
    const cyanGlow = new THREE.MeshBasicMaterial({ color: 0x00e3fd });
    const blueGlow = new THREE.MeshBasicMaterial({ color: 0x0066ff });

    // Chassis Frame
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.3, 2.2), glassMat);
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.72, 2.32, 2.22)),
      new THREE.LineBasicMaterial({ color: 0x424656 })
    );
    heroRig.add(chassis, edges);

    // Base & Top Plates
    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.1, 2.24), darkMetal);
    basePlate.position.y = -1.15;
    heroRig.add(basePlate);

    const topPlate = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.08, 2.24), darkMetal);
    topPlate.position.y = 1.15;
    heroRig.add(topPlate);

    // Motherboard
    const mobo = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 1.65, 1.45),
      new THREE.MeshStandardMaterial({ color: 0x1c1f2a, metalness: 0.5, roughness: 0.4 })
    );
    mobo.position.set(-0.62, 0.1, -0.1);
    heroRig.add(mobo);

    // CPU Cooler Block
    const cpuGroup = new THREE.Group();
    const cpuBlock = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 24), darkMetal);
    cpuBlock.rotation.z = Math.PI / 2;
    cpuBlock.position.set(-0.48, 0.35, -0.1);
    const cpuRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 12, 32), cyanGlow);
    cpuRing.rotation.y = Math.PI / 2;
    cpuRing.position.set(-0.4, 0.35, -0.1);
    cpuGroup.add(cpuBlock, cpuRing);
    heroRig.add(cpuGroup);

    // RAM Sticks (2x)
    const ramGroup = new THREE.Group();
    for (let i = 0; i < 2; i++) {
      const stick = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.55, 0.05), darkMetal);
      stick.position.set(-0.5, 0.35, 0.28 + i * 0.1);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.52, 0.04), cyanGlow);
      bar.position.set(-0.42, 0.35, 0.28 + i * 0.1);
      ramGroup.add(stick, bar);
    }
    heroRig.add(ramGroup);

    // Flagship RTX GPU
    const gpuGroup = new THREE.Group();
    const gpuBody = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.28, 1.35), darkMetal);
    gpuBody.position.set(-0.2, -0.2, 0.05);
    const gpuStrip = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 1.25), blueGlow);
    gpuStrip.position.set(0.18, -0.15, 0.05);
    gpuGroup.add(gpuBody, gpuStrip);
    heroRig.add(gpuGroup);

    // 3x Front Fans
    const fans = [];
    for (let i = 0; i < 3; i++) {
      const fanGroup = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.022, 10, 28), cyanGlow);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 16), darkMetal);
      hub.rotation.x = Math.PI / 2;
      fanGroup.add(ring, hub);
      fanGroup.position.set(0, -0.6 + i * 0.6, 1.05);
      fans.push(fanGroup);
      heroRig.add(fanGroup);
    }

    // Floating Satellite Components
    const satCpu = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.32, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x262a35, metalness: 0.8, roughness: 0.2 })
    );
    satCpu.position.set(-1.6, 0.9, 0.8);
    heroRig.add(satCpu);

    const satChip = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.14, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x0066ff, metalness: 0.6, roughness: 0.25 })
    );
    satChip.position.set(1.5, -0.5, 0.9);
    heroRig.add(satChip);

    // Drag interaction
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      heroRig.rotation.y += (e.clientX - prevX) * 0.008;
      heroRig.rotation.x += (e.clientY - prevY) * 0.005;
      heroRig.rotation.x = Math.max(-0.5, Math.min(0.5, heroRig.rotation.x));
      prevX = e.clientX;
      prevY = e.clientY;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointermove', onPointerMove);

    let animId;
    const animateHero = () => {
      animId = requestAnimationFrame(animateHero);
      if (!isDragging) heroRig.rotation.y += 0.0035;
      fans.forEach((f) => {
        f.rotation.z += 0.05;
      });

      const t = Date.now() * 0.002;
      satCpu.position.y = 0.9 + Math.sin(t) * 0.12;
      satChip.position.y = -0.5 + Math.cos(t * 1.1) * 0.12;

      const exploded = rigControlRef.current.exploded;
      const targetGpuX = exploded ? 0.85 : 0;
      const targetCpuX = exploded ? 0.45 : 0;
      const targetRamZ = exploded ? 0.35 : 0;
      gpuGroup.position.x += (targetGpuX - gpuGroup.position.x) * 0.1;
      cpuGroup.position.x += (targetCpuX - cpuGroup.position.x) * 0.1;
      ramGroup.position.z += (targetRamZ - ramGroup.position.z) * 0.1;

      camera.position.setLength(rigControlRef.current.zoom);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    animateHero();

    const onResize = () => {
      if (!container.clientWidth) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      rigControlRef.current.rig = null;
    };
  }, []);

  const handleZoom = (factor) => {
    rigControlRef.current.zoom = Math.max(3.2, Math.min(8.0, rigControlRef.current.zoom * factor));
  };

  const handleReset = () => {
    rigControlRef.current.zoom = 5.4;
    setIsExploded(false);
    if (rigControlRef.current.rig) {
      rigControlRef.current.rig.rotation.set(0, 0, 0);
    }
  };

  return (
    <section id="hero" className="relative nexus-grid-bg border-b border-outline-variant/30 overflow-hidden">
      {/* Subtle Particle Background Canvas */}
      <canvas
        ref={particlesRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-full bg-surface-container/90 border border-secondary-container/40">
            <span className="w-2 h-2 rounded-full bg-secondary-container" />
            <span className="font-mono text-label-sm text-secondary uppercase">
              FLAGSHIP 3D HARDWARE ARCHITECTURE
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            BUILD YOUR NEXT GENERATION.
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Discover high-performance PC components engineered for excellence. Inspect every processor, GPU, and custom liquid-cooled chassis in real-time 3D before it ships to your desk.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#showcase"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-primary-container text-on-primary-container font-body text-label-lg hover:bg-electric-blue/90 transition-colors duration-state-change"
            >
              <span>Explore Products</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_downward
              </span>
            </a>

            <a
              href="#builder"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-surface-container-high/90 text-on-surface border border-outline-variant/60 font-body text-label-lg hover:border-secondary-container hover:text-secondary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">
                memory
              </span>
              <span>Build Your PC</span>
            </a>
          </div>

          {/* Telemetry Highlights */}
          <div className="grid grid-cols-3 gap-gutter-md pt-gutter-lg border-t border-outline-variant/30">
            <div>
              <p className="font-mono text-title-lg text-on-surface tabular-nums">100%</p>
              <p className="font-body text-body-md text-on-surface-variant">Fitment Verified</p>
            </div>
            <div>
              <p className="font-mono text-title-lg text-secondary tabular-nums">48 HRS</p>
              <p className="font-body text-body-md text-on-surface-variant">Insured Dispatch</p>
            </div>
            <div>
              <p className="font-mono text-title-lg text-on-surface tabular-nums">3 YRS</p>
              <p className="font-body text-body-md text-on-surface-variant">NEXUS Care</p>
            </div>
          </div>
        </div>

        {/* Right 3D Interactive Gaming PC Viewport */}
        <div className="lg:col-span-6">
          <div className="relative rounded-xl bg-surface-container-lowest/90 border border-outline-variant/50 overflow-hidden">
            {/* Viewport Top HUD */}
            <div className="flex items-center justify-between px-gutter-md py-3 border-b border-outline-variant/30 bg-surface-container-low/80 backdrop-blur-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-secondary text-[18px]" aria-hidden="true">
                  3d_rotation
                </span>
                <span className="font-mono text-label-sm text-on-surface">
                  NEXUS APEX-01 RIG • INTERACTIVE 3D
                </span>
              </div>
              <span className="font-mono text-label-sm text-on-surface-variant hidden sm:inline">
                DRAG TO ORBIT
              </span>
            </div>

            {/* Three.js Canvas Container */}
            <div
              ref={rigContainerRef}
              className="relative w-full h-[380px] sm:h-[440px] cursor-grab active:cursor-grabbing bg-surface-container-lowest"
            />

            {/* Floating Component Telemetry Chips */}
            <div className="px-gutter-md py-3 border-t border-outline-variant/30 bg-surface-container-low/90 flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex flex-wrap items-center gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => setIsExploded((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-surface-container-high border text-on-surface hover:border-secondary-container font-mono text-label-sm transition-colors ${
                    isExploded ? 'border-secondary-container' : 'border-outline-variant/50'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px] text-secondary" aria-hidden="true">
                    layers
                  </span>
                  <span>Explode Parts</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleZoom(0.85)}
                  aria-label="Zoom in 3D model"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-surface-container-high border border-outline-variant/50 text-on-surface hover:border-secondary-container"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    zoom_in
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleZoom(1.18)}
                  aria-label="Zoom out 3D model"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-surface-container-high border border-outline-variant/50 text-on-surface hover:border-secondary-container"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    zoom_out
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-surface-container-high border border-outline-variant/50 text-on-surface-variant hover:text-on-surface font-mono text-label-sm"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    restart_alt
                  </span>
                  <span>Reset</span>
                </button>
              </div>
              <span className="font-mono text-label-sm text-secondary">RTX 4090 + i9-14900K</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
