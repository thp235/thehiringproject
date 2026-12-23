"use client";

import { useEffect, useRef } from "react";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function hash(n: number): number {
  const x = Math.sin(n * 127.1 + n * 0.3 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function snoise(x: number, y: number, z = 0): number {
  return hash(x * 1.3 + y * 2.7 + z * 0.9) * 2 - 1;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.min(1, Math.max(0, t));
}

function smoothstep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

// ─── Australia outline (normalized [0,1]: x=east, y=south-is-high) ───────────
const AUS_OUTLINE: [number, number][] = [
  [0.44, 0.07], [0.39, 0.09], [0.34, 0.08], [0.27, 0.15],
  [0.22, 0.22], [0.14, 0.26], [0.08, 0.35], [0.02, 0.44],
  [0.00, 0.54], [0.00, 0.60], [0.02, 0.68], [0.03, 0.72],
  [0.05, 0.75], [0.10, 0.73], [0.14, 0.72], [0.20, 0.70],
  [0.25, 0.70], [0.32, 0.69], [0.42, 0.68], [0.50, 0.66],
  [0.58, 0.66], [0.59, 0.69], [0.60, 0.72], [0.59, 0.74],
  [0.60, 0.76], [0.63, 0.79], [0.68, 0.82], [0.74, 0.85],
  [0.80, 0.86], [0.85, 0.82], [0.90, 0.80], [0.93, 0.70],
  [0.97, 0.63], [0.99, 0.55], [0.98, 0.51], [0.96, 0.43],
  [0.91, 0.38], [0.88, 0.32], [0.82, 0.27], [0.80, 0.20],
  [0.78, 0.02], [0.72, 0.03], [0.68, 0.05], [0.65, 0.07],
  [0.60, 0.07], [0.55, 0.14], [0.52, 0.08], [0.49, 0.06],
  [0.44, 0.07],
];

const TAS_OUTLINE: [number, number][] = [
  [0.80, 0.90], [0.84, 0.88], [0.87, 0.91], [0.86, 0.95],
  [0.82, 0.97], [0.78, 0.95], [0.78, 0.92], [0.80, 0.90],
];

function pointInPolygon(px: number, py: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function genAusPoints(count: number): [number, number][] {
  const pts: [number, number][] = [...AUS_OUTLINE, ...AUS_OUTLINE, ...AUS_OUTLINE, ...TAS_OUTLINE, ...TAS_OUTLINE];
  let attempts = 0;
  while (pts.length < count && attempts < count * 25) {
    const px = hash(attempts * 1.37) * 1.0;
    const py = hash(attempts * 2.11) * 1.0;
    if (pointInPolygon(px, py, AUS_OUTLINE) || pointInPolygon(px, py, TAS_OUTLINE)) pts.push([px, py]);
    attempts++;
  }
  while (pts.length < count) pts.push([hash(pts.length * 3.7), hash(pts.length * 5.1)]);
  return pts;
}

function uvToAus3D(uv: [number, number]): [number, number, number] {
  return [
    (uv[0] - 0.5) * 3.8 + 1.6,
    (0.5 - uv[1]) * 2.6,
    0,
  ];
}

// ─── Resume texture generation ────────────────────────────────────────────────

function makeResumeCanvas(variant: number, isYou = false): HTMLCanvasElement {
  const W = 128, H = 180;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d")!;

  const bgs = ["#e6e2f4", "#dce3f0", "#e0eaf8", "#ece6f8", "#dae8f6"];
  ctx.fillStyle = isYou ? "#ffffff" : bgs[variant % bgs.length];
  ctx.fillRect(0, 0, W, H);

  if (isYou) {
    ctx.strokeStyle = "#5b5bff";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(1.5, 1.5, W - 3, H - 3);
  } else {
    ctx.strokeStyle = "rgba(80,80,180,0.2)";
    ctx.lineWidth = 1;
    ctx.strokeRect(1, 1, W - 2, H - 2);
  }

  // Header block
  const hc = ["#8488c0", "#8898cc", "#7890c8", "#8880c4", "#78a0cc"];
  ctx.fillStyle = isYou ? "#0f1e45" : hc[variant % hc.length];
  ctx.fillRect(8, 8, isYou ? 76 : 50 + (variant * 7 % 22), 9);
  ctx.fillStyle = isYou ? "#5b5bff" : "rgba(100,100,180,0.5)";
  ctx.fillRect(8, 22, isYou ? 44 : 33 + (variant * 5 % 16), 5);

  // Divider
  ctx.strokeStyle = isYou ? "rgba(91,91,255,0.2)" : "rgba(100,100,160,0.25)";
  ctx.lineWidth = 0.75;
  ctx.beginPath(); ctx.moveTo(8, 34); ctx.lineTo(W - 8, 34); ctx.stroke();

  // Content lines
  for (let i = 0; i < 7; i++) {
    const y = 42 + i * 18;
    const isHdr = i % 3 === 0;
    ctx.fillStyle = isYou
      ? (isHdr ? "#0f1e45" : "#66669a")
      : (isHdr ? "rgba(60,60,140,0.8)" : "rgba(100,100,160,0.45)");
    const w = isHdr
      ? W - 20
      : (W - 20) * (0.38 + ((i * 17 + variant * 11) % 10) * 0.056);
    ctx.fillRect(8, y, w, isHdr ? 6 : 4);
    if (!isHdr) {
      ctx.fillStyle = isYou ? "rgba(90,90,180,0.25)" : "rgba(120,120,180,0.2)";
      ctx.fillRect(8, y + 6, w * 0.62, 3);
    }
  }

  return c;
}

// ─── Main component ───────────────────────────────────────────────────────────

export function ResumeCyclone({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const killedRef = useRef(false);

  useEffect(() => {
    killedRef.current = false;
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Reduced motion check
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    import("three").then((THREE) => {
      if (killedRef.current || !canvas) return;

      const W0 = canvas.parentElement?.clientWidth ?? window.innerWidth;
      const H0 = canvas.parentElement?.clientHeight ?? window.innerHeight;
      const isMobile = W0 < 640;
      const isTablet = W0 < 1024;
      const N = isMobile ? 400 : isTablet ? 900 : 2200;

      // === Renderer ===
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
      renderer.setSize(W0, H0, false);
      renderer.setClearColor(0x000000, 0);

      // === Scene + Camera ===
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, W0 / H0, 0.1, 100);
      camera.position.set(0.5, 0.5, 7);
      camera.lookAt(0.5, 0.5, 0);

      // === Textures ===
      const textures = [0, 1, 2, 3, 4].map((v) => new THREE.CanvasTexture(makeResumeCanvas(v)));
      const youTex = new THREE.CanvasTexture(makeResumeCanvas(0, true));

      // === Geometry ===
      const geo = new THREE.PlaneGeometry(0.3, 0.42);

      // Create 6 InstancedMeshes (1 "You" + 5 variants)
      const youMesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ map: youTex, transparent: true, side: THREE.DoubleSide, depthWrite: false }), 1);
      youMesh.frustumCulled = false;
      scene.add(youMesh);

      const varCount = Math.floor((N - 1) / 5);
      const varMeshes = textures.map((t, v) => {
        const cnt = v < 4 ? varCount : N - 1 - varCount * 4;
        const m = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false }), cnt);
        m.frustumCulled = false;
        scene.add(m);
        return { mesh: m, offset: 1 + v * varCount, count: cnt };
      });

      const meshGroups = [{ mesh: youMesh, offset: 0, count: 1 }, ...varMeshes];

      // === Position / rotation buffers ===
      const pos = new Float32Array(N * 3);
      const vel = new Float32Array(N * 3); // velocity for smooth motion
      const rot = new Float32Array(N * 3);
      const rotVel = new Float32Array(N * 3);
      const cycleTargets = new Float32Array(N * 3);
      const pileTargets = new Float32Array(N * 3);
      const ausTargets = new Float32Array(N * 3);
      const scaleArr = new Float32Array(N).fill(1);
      scaleArr[0] = isMobile ? 1.5 : 1.9; // "You" doc

      // Flutter props per instance
      const fp = new Float32Array(N); // flutter phase
      const fs = new Float32Array(N); // flutter speed
      for (let i = 0; i < N; i++) {
        fp[i] = hash(i * 7.3) * Math.PI * 2;
        fs[i] = 0.8 + hash(i * 2.1) * 1.7;
      }

      // === Generate cyclone target positions ===
      for (let i = 0; i < N; i++) {
        if (i === 0) { cycleTargets[0] = 1.5; cycleTargets[1] = 1.2; cycleTargets[2] = 0.8; continue; }
        const fi = i / N;
        const y = -2.5 + fi * 7.0 + (hash(i * 3.7) - 0.5) * 1.0;
        const normalizedY = (y + 2.5) / 7.0;
        const r = 0.4 + normalizedY * 2.2 + (hash(i * 5.3) - 0.5) * 0.5;
        const arm = i % 8;
        const theta = (arm / 8) * Math.PI * 2 + fi * Math.PI * 2 * 14 + hash(i * 2.9) * 0.8;
        cycleTargets[i * 3]     = Math.cos(theta) * r + 0.8; // right-biased
        cycleTargets[i * 3 + 1] = y;
        cycleTargets[i * 3 + 2] = Math.sin(theta) * r;
      }

      // === Generate pile target positions ===
      for (let i = 0; i < N; i++) {
        if (i === 0) { pileTargets[0] = 0.5; pileTargets[1] = -1.2; pileTargets[2] = 0.3; continue; }
        const px = (hash(i * 4.1) - 0.5) * 5.0 + 0.4;
        const pz = (hash(i * 6.3) - 0.5) * 2.8;
        const dist = Math.sqrt(px * px * 0.3 + pz * pz) / 2.5;
        const mound = Math.max(0, 1.0 - dist * dist * 2.0) * hash(i * 8.7);
        pileTargets[i * 3]     = px;
        pileTargets[i * 3 + 1] = -2.2 + mound + hash(i * 9.1) * 0.4;
        pileTargets[i * 3 + 2] = pz;
      }

      // === Generate Australia target positions ===
      const ausPoints = genAusPoints(N);
      for (let i = 0; i < N; i++) {
        if (i === 0) { ausTargets[0] = 1.9; ausTargets[1] = -0.3; ausTargets[2] = 0.6; continue; }
        const [ax, ay, az] = uvToAus3D(ausPoints[i % ausPoints.length]);
        ausTargets[i * 3]     = ax + (hash(i * 0.3) - 0.5) * 0.12;
        ausTargets[i * 3 + 1] = ay + (hash(i * 0.5) - 0.5) * 0.12;
        ausTargets[i * 3 + 2] = az + snoise(ax, ay) * 0.3;
      }

      // === Init positions at cyclone ===
      for (let i = 0; i < N * 3; i++) {
        pos[i] = cycleTargets[i];
        vel[i] = 0;
      }
      for (let i = 0; i < N; i++) {
        rot[i * 3]     = hash(i * 2.3) * Math.PI * 2;
        rot[i * 3 + 1] = hash(i * 3.1) * Math.PI * 2;
        rot[i * 3 + 2] = hash(i * 4.7) * Math.PI * 2;
        rotVel[i * 3]     = (hash(i * 1.1) - 0.5) * 2.0;
        rotVel[i * 3 + 1] = (hash(i * 1.9) - 0.5) * 1.5;
        rotVel[i * 3 + 2] = (hash(i * 2.7) - 0.5) * 0.8;
      }

      // === Reusable THREE objects (avoid GC in hot loop) ===
      const _mat = new THREE.Matrix4();
      const _pos = new THREE.Vector3();
      const _quat = new THREE.Quaternion();
      const _scale = new THREE.Vector3();
      const _euler = new THREE.Euler();

      // === State ===
      let time = 0;
      let mouseX = 0, mouseY = 0;
      let scrollPhase = 0; // 0=cyclone, 1=pile, 2=australia (smooth float)
      let lastTime = performance.now();

      // === Scroll tracking ===
      function onScroll() {
        const heroEl = document.getElementById("top");
        if (!heroEl) return;
        const heroH = heroEl.offsetHeight;
        const scrollY = window.scrollY;
        const p1 = Math.min(1, scrollY / (heroH * 1.2));

        // Australia phase: triggers when "how-it-works" enters viewport
        const ausEl = document.getElementById("how-it-works");
        let p2 = 0;
        if (ausEl) {
          const trigY = ausEl.offsetTop - window.innerHeight * 0.6;
          p2 = Math.max(0, Math.min(1, (scrollY - trigY) / (window.innerHeight * 0.8)));
        }

        scrollPhase = p2 > 0 ? 1 + p2 : p1;
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      // === Mouse ===
      function onMouseMove(e: MouseEvent) {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      }
      window.addEventListener("mousemove", onMouseMove, { passive: true });

      // === Resize ===
      let resizeTimer: ReturnType<typeof setTimeout>;
      function onResize() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          const c = canvasRef.current;
          if (!c?.parentElement) return;
          const W = c.parentElement.clientWidth;
          const H = c.parentElement.clientHeight;
          renderer.setSize(W, H, false);
          camera.aspect = W / H;
          camera.updateProjectionMatrix();
        }, 150);
      }
      window.addEventListener("resize", onResize, { passive: true });

      // === IntersectionObserver (pause when off screen) ===
      let visible = true;
      const io = new IntersectionObserver((entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      }, { threshold: 0 });
      if (canvas.parentElement) io.observe(canvas.parentElement);

      // === Main loop ===
      function animate(now: number) {
        if (killedRef.current) return;
        rafRef.current = requestAnimationFrame(animate);

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        if (!visible) return;
        time += dt;

        const phase0 = Math.max(0, Math.min(1, 1 - scrollPhase));        // pure cyclone
        const phase1 = Math.max(0, Math.min(1, scrollPhase));             // cyclone→pile
        const phase2 = Math.max(0, Math.min(1, scrollPhase - 1));         // pile→australia
        const inCyclone = phase0 > 0.1;

        // Camera subtle sway
        camera.position.x = lerp(camera.position.x, 0.5 + mouseX * 0.15, dt * 1.5);
        camera.position.y = lerp(camera.position.y, 0.5 + mouseY * 0.08, dt * 1.5);

        for (let i = 0; i < N; i++) {
          const fi = i / N;
          const flutterAmt = Math.sin(time * fs[i] + fp[i]) * 0.06;
          const flutterY   = Math.cos(time * fs[i] * 0.7 + fp[i]) * 0.04;

          // Determine target interpolated across all phases
          const pile_t = smoothstep(Math.min(1, phase1 * 2));     // 0→1 as phase goes 0→0.5
          const aus_t  = smoothstep(phase2);

          let tx = lerp(cycleTargets[i * 3],     pileTargets[i * 3],     pile_t);
          let ty = lerp(cycleTargets[i * 3 + 1], pileTargets[i * 3 + 1], pile_t);
          let tz = lerp(cycleTargets[i * 3 + 2], pileTargets[i * 3 + 2], pile_t);
          tx = lerp(tx, ausTargets[i * 3],     aus_t);
          ty = lerp(ty, ausTargets[i * 3 + 1], aus_t);
          tz = lerp(tz, ausTargets[i * 3 + 2], aus_t);

          // Add live cyclone orbital rotation when in cyclone phase
          if (inCyclone && aus_t < 0.1) {
            const y = cycleTargets[i * 3 + 1];
            const normalizedY = (y + 2.5) / 7.0;
            const r = 0.4 + normalizedY * 2.2;
            const arm = i % 8;
            const baseAngle = (arm / 8) * Math.PI * 2 + fi * Math.PI * 2 * 14;
            const theta = baseAngle + time * (0.25 + (i % 11) * 0.025);
            const orbX = Math.cos(theta) * r + 0.8;
            const orbZ = Math.sin(theta) * r;
            const orb_t = phase0;
            tx = lerp(tx, orbX + flutterAmt, orb_t);
            tz = lerp(tz, orbZ + flutterAmt * 0.5, orb_t);
            ty = lerp(ty, y + flutterY, orb_t);
          }

          // Mouse repulsion (3D projection approx)
          const mwx = mouseX * 3.5 + 0.5;
          const mwy = mouseY * 2.5 + 0.5;
          const dxi = tx - mwx, dyi = ty - mwy;
          const distSq = dxi * dxi + dyi * dyi;
          if (distSq < 2.0 && distSq > 0.001) {
            const strength = (2.0 - distSq) / 2.0 * 0.5;
            tx += dxi * strength;
            ty += dyi * strength;
          }

          // Spring physics for smooth arrival (spring constant + damping)
          const spring = 6.0, damp = 0.75;
          vel[i * 3]     = vel[i * 3]     * damp + (tx - pos[i * 3])     * spring * dt;
          vel[i * 3 + 1] = vel[i * 3 + 1] * damp + (ty - pos[i * 3 + 1]) * spring * dt;
          vel[i * 3 + 2] = vel[i * 3 + 2] * damp + (tz - pos[i * 3 + 2]) * spring * dt;
          pos[i * 3]     += vel[i * 3];
          pos[i * 3 + 1] += vel[i * 3 + 1];
          pos[i * 3 + 2] += vel[i * 3 + 2];

          // Rotation: tumble in cyclone, flatten in pile/aus
          if (inCyclone && aus_t < 0.2) {
            rot[i * 3]     += rotVel[i * 3]     * dt * phase0;
            rot[i * 3 + 1] += rotVel[i * 3 + 1] * dt * phase0;
            rot[i * 3 + 2] += rotVel[i * 3 + 2] * dt * phase0;
          } else {
            // Flatten toward camera-facing with slight tilt
            const flatTarget = aus_t > 0.5 ? 0 : snoise(i, 0) * 0.3;
            rot[i * 3]     = lerp(rot[i * 3],     flatTarget + snoise(i, time * 0.1) * 0.08 * (1 - aus_t), dt * 2);
            rot[i * 3 + 1] = lerp(rot[i * 3 + 1], snoise(i * 2, time * 0.05) * 0.1,  dt * 2);
            rot[i * 3 + 2] = lerp(rot[i * 3 + 2], snoise(i * 3, 0) * 0.4 * (1 - aus_t), dt * 2);
          }
        }

        // Upload matrices
        for (const { mesh, offset, count } of meshGroups) {
          for (let local = 0; local < count; local++) {
            const i = offset + local;
            _euler.set(rot[i * 3], rot[i * 3 + 1], rot[i * 3 + 2]);
            _quat.setFromEuler(_euler);
            _pos.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
            const s = scaleArr[i];
            _scale.set(s, s, s);
            _mat.compose(_pos, _quat, _scale);
            mesh.setMatrixAt(local, _mat);
          }
          mesh.instanceMatrix.needsUpdate = true;
        }

        renderer.render(scene, camera);
      }

      rafRef.current = requestAnimationFrame(animate);

      // Store cleanup
      const cleanup = () => {
        killedRef.current = true;
        cancelAnimationFrame(rafRef.current);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("resize", onResize);
        clearTimeout(resizeTimer);
        io.disconnect();
        renderer.dispose();
        textures.forEach((t) => t.dispose());
        youTex.dispose();
        geo.dispose();
        meshGroups.forEach(({ mesh }) => {
          (mesh.material as { dispose: () => void }).dispose();
          mesh.dispose();
        });
      };
      (canvasRef.current as HTMLCanvasElement & { _threeCleanup?: () => void })._threeCleanup = cleanup;
    });

    return () => {
      killedRef.current = true;
      cancelAnimationFrame(rafRef.current);
      const c = canvasRef.current as HTMLCanvasElement & { _threeCleanup?: () => void };
      c?._threeCleanup?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
