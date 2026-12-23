"use client";

import { useEffect, useRef } from "react";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function hash(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.min(1, Math.max(0, t));
}

function smoothstep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

// ─── Formation generators (normalized -1..1 output, scaled later) ────────────

type Pt3 = [number, number, number];

function targetBullseye(i: number, N: number): Pt3 {
  const rings = [0, 0.3, 0.6, 0.9, 1.2];
  const ring = i % rings.length;
  const r = rings[ring];
  if (r === 0) return [0, 0, 0];
  const count = Math.round(N * [0.02, 0.1, 0.2, 0.3, 0.38][ring]);
  const idx = Math.floor(i / rings.length);
  const theta = (idx / Math.max(1, count)) * Math.PI * 2 + hash(i) * 0.3;
  return [Math.cos(theta) * r, Math.sin(theta) * r, (hash(i * 3) - 0.5) * 0.1];
}

function targetBars(i: number, N: number): Pt3 {
  const nBars = 5;
  const bar = i % nBars;
  const heights = [0.5, 0.9, 0.7, 1.0, 0.6];
  const h = heights[bar];
  const slot = Math.floor(i / nBars);
  const perBar = Math.ceil(N / nBars);
  const bx = (bar / (nBars - 1)) * 2 - 1;
  const by = (slot / perBar) * h * 2 - 1 + h - 1;
  return [bx * 0.85, by, (hash(i * 2) - 0.5) * 0.08];
}

function targetResume(i: number, N: number): Pt3 {
  // Large resume shape: header, divider, content lines
  const section = i % 8;
  if (section < 2) {
    // Header area
    return [
      (hash(i * 1.3) - 0.5) * 1.4,
      0.6 + hash(i * 2.1) * 0.25,
      (hash(i * 3) - 0.5) * 0.08,
    ];
  } else if (section === 2) {
    // Divider line
    return [(hash(i * 4.1) - 0.5) * 1.6, 0.35, 0];
  } else {
    // Content rows
    const row = section - 3;
    const isIndented = hash(i * 5) > 0.6;
    const xOff = isIndented ? 0.15 : 0;
    const xEnd = isIndented ? 0.9 : 1.6;
    return [
      -0.8 + xOff + hash(i * 1.7) * xEnd,
      0.2 - row * 0.22,
      (hash(i * 6) - 0.5) * 0.06,
    ];
  }
}

function targetProfile(i: number, N: number): Pt3 {
  // Professional profile: banner, avatar area, info rows
  const section = i % 6;
  if (section === 0) {
    // Banner
    return [(hash(i * 1.1) - 0.5) * 2, 0.75, (hash(i * 2) - 0.5) * 0.05];
  } else if (section === 1) {
    // Avatar circle
    const theta = hash(i * 3) * Math.PI * 2;
    const r = 0.15 + hash(i * 4) * 0.1;
    return [-0.7 + Math.cos(theta) * r, 0.45 + Math.sin(theta) * r, 0];
  } else {
    // Info rows
    const row = section - 2;
    return [
      -0.6 + hash(i * 1.9) * 1.5,
      0.2 - row * 0.28,
      (hash(i * 5) - 0.5) * 0.06,
    ];
  }
}

function targetNetwork(i: number, N: number): Pt3 {
  // Radial network: center + spokes + outer nodes
  const perSpoke = Math.floor(N / 7);
  const spoke = Math.floor(i / perSpoke);
  if (spoke === 0) return [(hash(i * 2) - 0.5) * 0.15, (hash(i * 3) - 0.5) * 0.15, 0];
  const angle = ((spoke - 1) / 6) * Math.PI * 2;
  const dist = 0.4 + hash(i * 1.3) * 0.65;
  const jitter = hash(i * 4.1) * 0.12;
  return [
    Math.cos(angle) * dist + (hash(i * 5) - 0.5) * jitter,
    Math.sin(angle) * dist + (hash(i * 6) - 0.5) * jitter,
    (hash(i * 7) - 0.5) * 0.1,
  ];
}

function targetBubbles(i: number, N: number): Pt3 {
  const isLeft = i < N / 2;
  const theta = hash(i * 1.7) * Math.PI * 2;
  const r = hash(i * 2.3) * 0.5;
  const cx = isLeft ? -0.4 : 0.35;
  const cy = isLeft ? 0.2 : -0.2;
  return [
    cx + Math.cos(theta) * r * 0.9,
    cy + Math.sin(theta) * r * 0.6,
    (hash(i * 3) - 0.5) * 0.06,
  ];
}

const FORMATIONS: ((i: number, N: number) => Pt3)[] = [
  targetBullseye,
  targetBars,
  targetResume,
  targetProfile,
  targetNetwork,
  targetBubbles,
];

// ─── Component ────────────────────────────────────────────────────────────────

interface Props {
  stepIndex: number; // 0-5
  className?: string;
}

export function ProgramViz({ stepIndex, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const killedRef = useRef(false);
  const stateRef = useRef<{
    pos: Float32Array;
    vel: Float32Array;
    targets: Float32Array;
    colors: Float32Array;
    N: number;
    time: number;
    stepIndex: number;
  } | null>(null);

  // Update targets when stepIndex changes
  useEffect(() => {
    const s = stateRef.current;
    if (!s) return;
    s.stepIndex = stepIndex;
    const fn = FORMATIONS[Math.min(stepIndex, FORMATIONS.length - 1)];
    for (let i = 0; i < s.N; i++) {
      const [tx, ty, tz] = fn(i, s.N);
      s.targets[i * 3]     = tx;
      s.targets[i * 3 + 1] = ty;
      s.targets[i * 3 + 2] = tz;
    }
  }, [stepIndex]);

  useEffect(() => {
    killedRef.current = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const W = canvas.clientWidth || 400;
    const H = canvas.clientHeight || 500;
    canvas.width = Math.round(W * Math.min(window.devicePixelRatio, 2));
    canvas.height = Math.round(H * Math.min(window.devicePixelRatio, 2));
    const ctx = canvas.getContext("2d")!;
    const dpr = canvas.width / W;

    const isMobile = W < 600;
    const N = isMobile ? 180 : 380;
    const scale = Math.min(W, H) * 0.38 * dpr;

    const pos = new Float32Array(N * 3);
    const vel = new Float32Array(N * 3);
    const targets = new Float32Array(N * 3);

    // Assign colors: cobalt, navy, lavender
    const colors: string[] = [];
    const palette = ["#5b5bff", "#0f1e45", "#9090c8", "#c8c4f4", "#7878e8"];
    for (let i = 0; i < N; i++) {
      colors.push(palette[i % palette.length]);
    }

    // Init scattered
    for (let i = 0; i < N; i++) {
      pos[i * 3]     = (hash(i * 2.1) - 0.5) * 2;
      pos[i * 3 + 1] = (hash(i * 3.7) - 0.5) * 2;
      pos[i * 3 + 2] = 0;
    }

    const fn = FORMATIONS[Math.min(stepIndex, FORMATIONS.length - 1)];
    for (let i = 0; i < N; i++) {
      const [tx, ty, tz] = fn(i, N);
      targets[i * 3] = tx; targets[i * 3 + 1] = ty; targets[i * 3 + 2] = tz;
    }

    stateRef.current = { pos, vel, targets, colors: new Float32Array(N), N, time: 0, stepIndex };
    let time = 0;
    let lastNow = performance.now();

    function draw(now: number) {
      if (killedRef.current) return;
      rafRef.current = requestAnimationFrame(draw);

      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      time += dt;

      const s = stateRef.current;
      if (!s) return;

      // Update positions with spring physics
      const spring = 7, damp = 0.78;
      for (let i = 0; i < N; i++) {
        const jitter = Math.sin(time * (0.8 + hash(i) * 1.4) + hash(i * 7) * Math.PI * 2) * 0.018;
        const jtarget_x = targets[i * 3] + jitter;
        const jtarget_y = targets[i * 3 + 1] + jitter * 0.6;

        vel[i * 3]     = vel[i * 3] * damp + (jtarget_x - pos[i * 3]) * spring * dt;
        vel[i * 3 + 1] = vel[i * 3 + 1] * damp + (jtarget_y - pos[i * 3 + 1]) * spring * dt;
        pos[i * 3]     += vel[i * 3];
        pos[i * 3 + 1] += vel[i * 3 + 1];
      }

      // Clear
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      ctx.clearRect(0, 0, canvas!.width, canvas!.height);

      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      const cx = canvas!.width / 2;
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      const cy = canvas!.height / 2;

      // Draw connection lines for network formation
      if (s.stepIndex === 4) {
        ctx.strokeStyle = "rgba(91,91,255,0.08)";
        ctx.lineWidth = dpr;
        for (let i = 0; i < N; i += 5) {
          const ix = cx + pos[i * 3] * scale;
          const iy = cy - pos[i * 3 + 1] * scale;
          const ix2 = cx + pos[0];
          const iy2 = cy - pos[1];
          ctx.beginPath();
          ctx.moveTo(ix, iy);
          ctx.lineTo(cx + pos[0] * scale, cy - pos[1] * scale);
          ctx.stroke();
          void [ix2, iy2]; // suppress unused warning
        }
      }

      // Draw documents as small rounded rectangles
      for (let i = 0; i < N; i++) {
        const x = cx + pos[i * 3] * scale;
        const y = cy - pos[i * 3 + 1] * scale;
        const w = (3 + hash(i) * 3) * dpr;
        const h = w * 1.4;
        const alpha = 0.55 + hash(i * 11) * 0.4;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = colors[i % colors.length];

        // Rounded rect
        const r = w * 0.25;
        ctx.beginPath();
        ctx.moveTo(x - w / 2 + r, y - h / 2);
        ctx.lineTo(x + w / 2 - r, y - h / 2);
        ctx.arcTo(x + w / 2, y - h / 2, x + w / 2, y - h / 2 + r, r);
        ctx.lineTo(x + w / 2, y + h / 2 - r);
        ctx.arcTo(x + w / 2, y + h / 2, x + w / 2 - r, y + h / 2, r);
        ctx.lineTo(x - w / 2 + r, y + h / 2);
        ctx.arcTo(x - w / 2, y + h / 2, x - w / 2, y + h / 2 - r, r);
        ctx.lineTo(x - w / 2, y - h / 2 + r);
        ctx.arcTo(x - w / 2, y - h / 2, x - w / 2 + r, y - h / 2, r);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // "You" highlight for step 0 (bullseye center)
      if (s.stepIndex === 0) {
        const yx = cx + pos[0] * scale;
        const yy = cy - pos[1] * scale;
        ctx.save();
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#5b5bff";
        ctx.lineWidth = 1.5 * dpr;
        const yw = 10 * dpr, yh = 14 * dpr;
        const yr = 1.5 * dpr;
        ctx.beginPath();
        ctx.moveTo(yx - yw / 2 + yr, yy - yh / 2);
        ctx.lineTo(yx + yw / 2 - yr, yy - yh / 2);
        ctx.arcTo(yx + yw / 2, yy - yh / 2, yx + yw / 2, yy - yh / 2 + yr, yr);
        ctx.lineTo(yx + yw / 2, yy + yh / 2 - yr);
        ctx.arcTo(yx + yw / 2, yy + yh / 2, yx + yw / 2 - yr, yy + yh / 2, yr);
        ctx.lineTo(yx - yw / 2 + yr, yy + yh / 2);
        ctx.arcTo(yx - yw / 2, yy + yh / 2, yx - yw / 2, yy + yh / 2 - yr, yr);
        ctx.lineTo(yx - yw / 2, yy - yh / 2 + yr);
        ctx.arcTo(yx - yw / 2, yy - yh / 2, yx - yw / 2 + yr, yy - yh / 2, yr);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    rafRef.current = requestAnimationFrame(draw);

    function onResize() {
      const c = canvasRef.current;
      if (!c?.parentElement) return;
      c.width = Math.round(c.parentElement.clientWidth * Math.min(window.devicePixelRatio, 2));
      c.height = Math.round(c.parentElement.clientHeight * Math.min(window.devicePixelRatio, 2));
    }
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      killedRef.current = true;
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      stateRef.current = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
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
