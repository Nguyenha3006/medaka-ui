import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Counts up a number smoothly when scrolled into view
 */
export function AnimatedCounter({
  to,
  suffix = "",
  duration = 1.1,
  className = "",
}: {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setVal(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {val}
      {suffix}
    </span>
  );
}

/**
 * Tactile mouse-driven 3D perspective tilt + soft lavender light sheen
 */
export function TiltFrame({
  children,
  className = "",
  maxTilt = 6,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 260,
    damping: 22,
  });
  const glareX = useSpring(useTransform(rawX, [-0.5, 0.5], ["15%", "85%"]), {
    stiffness: 220,
    damping: 24,
  });
  const glareY = useSpring(useTransform(rawY, [-0.5, 0.5], ["15%", "85%"]), {
    stiffness: 220,
    damping: 24,
  });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <div style={{ perspective: 950 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([x, y]) =>
                `radial-gradient(circle at ${x} ${y}, rgba(180,167,227,0.22), transparent 62%)`
            ),
          }}
        />
      </motion.div>
    </div>
  );
}

/**
 * Magnetic spring pull on primary CTA buttons
 */
export function MagneticButton({
  children,
  onClick,
  className = "",
  ariaLabel,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit";
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 18 });
  const sy = useSpring(y, { stiffness: 300, damping: 18 });

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.16);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.22);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

/**
 * Crisp word-by-word masked headline reveal
 */
export function MaskedHeadline({
  lines,
  accentLineIndex = 1,
  className = "",
}: {
  lines: string[];
  accentLineIndex?: number;
  className?: string;
}) {
  return (
    <h1 className={className}>
      {lines.map((line, lineIdx) => (
        <span
          key={line}
          className={`block overflow-hidden pb-1 ${
            lineIdx === accentLineIndex ? "text-[#6850a8] mt-1" : ""
          }`}
        >
          <motion.span
            className="block"
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              delay: 0.08 + lineIdx * 0.14,
              duration: 0.72,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

interface SpringNode {
  bx: number;
  by: number;
  nx: number;
  ny: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
}

// Single shared global pointer tracker so neighboring PuddingFrame cards
// react together when the cursor sweeps across gaps or approaches edges.
export const globalPointer = {
  x: -9999,
  y: -9999,
  vx: 0,
  vy: 0,
  lastTime: 0,
  lastDecay: 0,
  active: false,
  listeners: new Set<() => void>(),
  bound: false,
};

export function bindGlobalPointer() {
  if (globalPointer.bound || typeof window === "undefined") return;
  globalPointer.bound = true;

  const onMove = (e: PointerEvent) => {
    const now = performance.now();
    const dt = Math.max(8, now - (globalPointer.lastTime || now - 16));
    if (globalPointer.active) {
      const rawVx = ((e.clientX - globalPointer.x) / dt) * 16;
      const rawVy = ((e.clientY - globalPointer.y) / dt) * 16;
      globalPointer.vx = Math.max(-42, Math.min(42, globalPointer.vx * 0.35 + rawVx * 0.65));
      globalPointer.vy = Math.max(-42, Math.min(42, globalPointer.vy * 0.35 + rawVy * 0.65));
    } else {
      globalPointer.vx = 0;
      globalPointer.vy = 0;
    }
    globalPointer.x = e.clientX;
    globalPointer.y = e.clientY;
    globalPointer.lastTime = now;
    globalPointer.active = true;

    globalPointer.listeners.forEach((fn) => fn());
  };

  const onLeave = () => {
    globalPointer.active = false;
    globalPointer.vx = 0;
    globalPointer.vy = 0;
    globalPointer.listeners.forEach((fn) => fn());
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave, { passive: true });
}

/**
 * Generates densely spaced perimeter nodes with outward unit normals
 * so deep liquid S-waves and bell-curve bulges stay silky smooth.
 */
function buildRoundedRectNodes(
  w: number,
  h: number,
  r: number,
  pad: number
): SpringNode[] {
  const cr = Math.max(6, Math.min(r, w / 2 - 2, h / 2 - 2));
  const nodes: SpringNode[] = [];
  const push = (x: number, y: number, nx: number, ny: number) =>
    nodes.push({
      bx: x + pad,
      by: y + pad,
      nx,
      ny,
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
    });

  const topLen = Math.max(1, w - 2 * cr);
  const sideLen = Math.max(1, h - 2 * cr);
  const topSegs = Math.max(8, Math.min(28, Math.round(topLen / 24)));
  const sideSegs = Math.max(6, Math.min(20, Math.round(sideLen / 24)));
  const cornerSteps = Math.max(4, Math.min(7, Math.round(cr / 10)));

  // Top edge (left -> right)
  for (let i = 0; i <= topSegs; i++) {
    const t = i / topSegs;
    push(cr + topLen * t, 0, 0, -1);
  }
  // Top-right corner
  for (let i = 1; i <= cornerSteps; i++) {
    const a = -Math.PI / 2 + (Math.PI / 2) * (i / cornerSteps);
    push(w - cr + Math.cos(a) * cr, cr + Math.sin(a) * cr, Math.cos(a), Math.sin(a));
  }
  // Right edge (top -> bottom)
  for (let i = 1; i <= sideSegs; i++) {
    const t = i / sideSegs;
    push(w, cr + sideLen * t, 1, 0);
  }
  // Bottom-right corner
  for (let i = 1; i <= cornerSteps; i++) {
    const a = (Math.PI / 2) * (i / cornerSteps);
    push(w - cr + Math.cos(a) * cr, h - cr + Math.sin(a) * cr, Math.cos(a), Math.sin(a));
  }
  // Bottom edge (right -> left)
  for (let i = 1; i <= topSegs; i++) {
    const t = i / topSegs;
    push(w - cr - topLen * t, h, 0, 1);
  }
  // Bottom-left corner
  for (let i = 1; i <= cornerSteps; i++) {
    const a = Math.PI / 2 + (Math.PI / 2) * (i / cornerSteps);
    push(cr + Math.cos(a) * cr, h - cr + Math.sin(a) * cr, Math.cos(a), Math.sin(a));
  }
  // Left edge (bottom -> top)
  for (let i = 1; i <= sideSegs; i++) {
    const t = i / sideSegs;
    push(0, h - cr - sideLen * t, -1, 0);
  }
  // Top-left corner
  for (let i = 1; i < cornerSteps; i++) {
    const a = Math.PI + (Math.PI / 2) * (i / cornerSteps);
    push(cr + Math.cos(a) * cr, cr + Math.sin(a) * cr, Math.cos(a), Math.sin(a));
  }

  return nodes;
}

/**
 * Closed quadratic midpoint spline through deformed perimeter nodes
 */
function buildClosedSplinePath(nodes: SpringNode[]): string {
  const n = nodes.length;
  if (n < 3) return "";
  const px = (i: number) => {
    const nd = nodes[(i + n) % n];
    return nd.bx + nd.ox;
  };
  const py = (i: number) => {
    const nd = nodes[(i + n) % n];
    return nd.by + nd.oy;
  };

  const startX = (px(0) + px(1)) / 2;
  const startY = (py(0) + py(1)) / 2;
  let d = `M ${startX.toFixed(1)} ${startY.toFixed(1)}`;
  for (let i = 1; i <= n; i++) {
    const cx = px(i);
    const cy = py(i);
    const mx = (cx + px(i + 1)) / 2;
    const my = (cy + py(i + 1)) / 2;
    d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  return d + " Z";
}

/**
 * Tofu-Design-inspired liquid pudding frame:
 * - Edges & corners stretch smoothly along your cursor even as you glide near
 *   or between neighboring cards (shared proximity tracker).
 * - Fast sweeps carve deep bell/S-waves; pressing sends a juicy jelly shockwave.
 * - Releases recoil with silky underdamped spring wobble while inner text stays crisp.
 */
export function PuddingFrame({
  children,
  className = "",
  contentClassName = "",
  fill = "#ffffff",
  stroke = "#d6ccef",
  strokeWidth = 1.25,
  radius = 28,
  maxBulge = 42,
  shadow = "0 12px 30px rgba(61,46,107,0.07)",
  stiffness = 0.056,
  damping = 0.86,
  proximityMargin = 84,
  backdrop,
  id,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  radius?: number;
  maxBulge?: number;
  shadow?: string;
  stiffness?: number;
  damping?: number;
  proximityMargin?: number;
  backdrop?: ReactNode;
  id?: string;
  onClick?: () => void;
}) {
  const effectiveBulge = maxBulge;
  const pad = Math.max(44, Math.ceil(effectiveBulge + 18));
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const clipPathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const nodesRef = useRef<SpringNode[]>([]);
  const sizeRef = useRef({ w: 0, h: 0 });
  const rafRef = useRef<number | null>(null);
  const isPressedRef = useRef(false);
  const swayRef = useRef({ x: 0, y: 0 });
  const clipIdRef = useRef(
    id ?? `pudding-clip-${Math.random().toString(36).slice(2, 9)}`
  );

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const paint = () => {
    const d = buildClosedSplinePath(nodesRef.current);
    if (!d) return;
    pathRef.current?.setAttribute("d", d);
    clipPathRef.current?.setAttribute("d", d);
  };

  const computeTargets = (
    el: HTMLDivElement,
    nodes: SpringNode[],
    w: number,
    h: number
  ): { tx: number; ty: number }[] | null => {
    if (!globalPointer.active) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8) return null;

    // Quick coarse bounding check (skip cards far from pointer)
    const margin = proximityMargin;
    if (
      globalPointer.x < rect.left - margin ||
      globalPointer.x > rect.right + margin ||
      globalPointer.y < rect.top - margin ||
      globalPointer.y > rect.bottom + margin
    ) {
      return null;
    }

    const lx = globalPointer.x - rect.left;
    const ly = globalPointer.y - rect.top;
    const inside = lx >= 0 && lx <= w && ly >= 0 && ly <= h;
    const pressBoost = isPressedRef.current ? 1.38 : 1;

    // Gaussian bell-curve width scales softly with card size
    const sigma = Math.max(58, Math.min(138, Math.min(w, h) * 0.44));
    const twoSigmaSq = 2 * sigma * sigma;
    const targets: { tx: number; ty: number }[] = new Array(nodes.length);

    for (let i = 0; i < nodes.length; i++) {
      const nd = nodes[i];
      const bx = nd.bx - pad;
      const by = nd.by - pad;
      const dxp = lx - bx;
      const dyp = ly - by;
      const distSq = dxp * dxp + dyp * dyp;

      if (distSq > twoSigmaSq * 4.5) {
        targets[i] = { tx: 0, ty: 0 };
        continue;
      }

      const bell = Math.exp(-distSq / twoSigmaSq);
      // Signed projection onto edge outward normal:
      //  > 0 when pointer is OUTSIDE pulling past edge
      //  < 0 when pointer is INSIDE approaching edge from within
      const signedN = dxp * nd.nx + dyp * nd.ny;

      // Soft tofu magnetic bulge:
      // - When hovering INSIDE near an edge/corner -> edge billows OUT softly to meet cursor
      // - When approaching from OUTSIDE in a gap -> edge bends & kisses/ripples along cursor
      let normalPull = 0;
      if (inside) {
        const edgeCloseness = Math.max(0, 1 - Math.abs(signedN) / (sigma * 1.15));
        normalPull = edgeCloseness * bell * effectiveBulge * 0.7 * pressBoost;
      } else {
        // Pull softly toward pointer in the gap (btdesign/tofudesign elastic seam!)
        const distOutside = Math.max(0, signedN);
        const outsideFactor = Math.max(0, 1 - distOutside / (margin + 22));
        normalPull = outsideFactor * bell * effectiveBulge * 0.96 * pressBoost;
      }

      // Tangential + directional wake from pointer movement
      const dragX = globalPointer.vx * bell * 1.05 * pressBoost;
      const dragY = globalPointer.vy * bell * 1.05 * pressBoost;

      let tx = nd.nx * normalPull + dragX;
      let ty = nd.ny * normalPull + dragY;

      const mag = Math.hypot(tx, ty);
      if (mag > effectiveBulge) {
        const sc = effectiveBulge / mag;
        tx *= sc;
        ty *= sc;
      }

      targets[i] = { tx, ty };
    }

    return targets;
  };

  const step = () => {
    const el = wrapRef.current;
    const nodes = nodesRef.current;
    if (!el || nodes.length === 0) {
      rafRef.current = null;
      return;
    }

    const { w, h } = sizeRef.current;
    const targets = computeTargets(el, nodes, w, h);
    let moving = false;
    let sumOx = 0;
    let sumOy = 0;

    // Decay shared cursor velocity at most once per animation frame
    const now = performance.now();
    if (now - globalPointer.lastDecay >= 15) {
      globalPointer.vx *= 0.89;
      globalPointer.vy *= 0.89;
      if (Math.abs(globalPointer.vx) < 0.08) globalPointer.vx = 0;
      if (Math.abs(globalPointer.vy) < 0.08) globalPointer.vy = 0;
      globalPointer.lastDecay = now;
    }

    const n = nodes.length;
    for (let i = 0; i < n; i++) {
      const nd = nodes[i];
      const prev = nodes[(i - 1 + n) % n];
      const next = nodes[(i + 1) % n];
      const tgt = targets ? targets[i] : { tx: 0, ty: 0 };

      // Stronger neighbor wave propagation gives true silky gelatin ripple
      const avgOx = (prev.ox + next.ox) * 0.5;
      const avgOy = (prev.oy + next.oy) * 0.5;

      const fx = stiffness * (tgt.tx - nd.ox) + (avgOx - nd.ox) * 0.22;
      const fy = stiffness * (tgt.ty - nd.oy) + (avgOy - nd.oy) * 0.22;

      nd.vx = (nd.vx + fx) * damping;
      nd.vy = (nd.vy + fy) * damping;
      nd.ox += nd.vx;
      nd.oy += nd.vy;

      // Soft rubber clamp prevents self-intersection even on aggressive drags
      const dist = Math.hypot(nd.ox, nd.oy);
      if (dist > effectiveBulge * 1.12) {
        const sc = (effectiveBulge * 1.12) / dist;
        nd.ox *= sc;
        nd.oy *= sc;
      }

      sumOx += nd.ox;
      sumOy += nd.oy;

      if (
        Math.abs(nd.ox - tgt.tx) > 0.1 ||
        Math.abs(nd.oy - tgt.ty) > 0.1 ||
        Math.abs(nd.vx) > 0.06 ||
        Math.abs(nd.vy) > 0.06 ||
        Math.abs(tgt.tx) > 0.1 ||
        Math.abs(tgt.ty) > 0.1
      ) {
        moving = true;
      } else {
        nd.ox = tgt.tx;
        nd.oy = tgt.ty;
        nd.vx = 0;
        nd.vy = 0;
      }
    }

    paint();

    // Subtle crisp inner sway (max ±4.5px) so text stays razor sharp while feeling alive
    const targetSwayX = Math.max(-4.5, Math.min(4.5, (sumOx / n) * 0.32));
    const targetSwayY = Math.max(-4.5, Math.min(4.5, (sumOy / n) * 0.32));
    swayRef.current.x += (targetSwayX - swayRef.current.x) * 0.24;
    swayRef.current.y += (targetSwayY - swayRef.current.y) * 0.24;
    if (contentRef.current) {
      if (Math.abs(swayRef.current.x) < 0.05 && Math.abs(swayRef.current.y) < 0.05 && !moving) {
        contentRef.current.style.transform = "";
      } else {
        contentRef.current.style.transform = `translate3d(${swayRef.current.x.toFixed(2)}px, ${swayRef.current.y.toFixed(2)}px, 0)`;
      }
    }

    if (moving) {
      rafRef.current = requestAnimationFrame(step);
    } else {
      rafRef.current = null;
    }
  };

  const ensureAnimating = () => {
    if (prefersReduced) return;
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(step);
    }
  };

  // Observe element size to keep dense perimeter mesh tightly synced before paint
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const updateSize = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (w < 8 || h < 8) return;
      if (sizeRef.current.w === w && sizeRef.current.h === h) return;
      sizeRef.current = { w, h };
      nodesRef.current = buildRoundedRectNodes(w, h, radius, pad);
      if (svgRef.current) {
        svgRef.current.setAttribute("viewBox", `0 0 ${w + pad * 2} ${h + pad * 2}`);
      }
      paint();
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => {
      ro.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [radius, pad]);

  // Register with shared global pointer listener for cross-card proximity warping
  useEffect(() => {
    if (prefersReduced) return;
    bindGlobalPointer();

    const wakeIfNear = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const m = proximityMargin + 20;
      const near =
        globalPointer.active &&
        globalPointer.x >= rect.left - m &&
        globalPointer.x <= rect.right + m &&
        globalPointer.y >= rect.top - m &&
        globalPointer.y <= rect.bottom + m;

      if (near || rafRef.current !== null) {
        ensureAnimating();
      }
    };

    globalPointer.listeners.add(wakeIfNear);
    return () => {
      globalPointer.listeners.delete(wakeIfNear);
    };
  }, [proximityMargin, prefersReduced]);

  // Juicy radial gelatin shockwave when poking/clicking a card
  const triggerJiggle = (localX: number, localY: number, intensity = 1) => {
    if (prefersReduced) return;
    const nodes = nodesRef.current;
    const { w, h } = sizeRef.current;
    const influence = Math.max(120, Math.min(280, Math.max(w, h) * 0.72));
    const n = nodes.length;

    for (let i = 0; i < n; i++) {
      const nd = nodes[i];
      const bx = nd.bx - pad;
      const by = nd.by - pad;
      const dist = Math.hypot(bx - localX, by - localY);
      const localBoost = Math.exp(-(dist * dist) / (2 * influence * influence));
      const wave = 0.55 + 0.65 * Math.sin(i * 0.75);
      const impulse = (2.6 + localBoost * 7.8) * intensity * wave;
      nd.vx += nd.nx * impulse;
      nd.vy += nd.ny * impulse;
    }
    ensureAnimating();
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    // Soft entry splash right where cursor pierces the pudding edge
    triggerJiggle(lx, ly, 0.58);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isPressedRef.current = true;
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    triggerJiggle(e.clientX - rect.left, e.clientY - rect.top, 1.25);
  };

  const handlePointerUp = () => {
    isPressedRef.current = false;
    ensureAnimating();
  };

  const handlePointerLeave = () => {
    isPressedRef.current = false;
    ensureAnimating();
  };

  return (
    <div
      ref={wrapRef}
      onClick={onClick}
      onPointerEnter={handlePointerEnter}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      className={`relative ${className}`}
    >
      {/* Elastic SVG pudding skin & border */}
      <svg
        ref={svgRef}
        aria-hidden="true"
        className="pointer-events-none absolute overflow-visible"
        style={{
          inset: -pad,
          width: `calc(100% + ${pad * 2}px)`,
          height: `calc(100% + ${pad * 2}px)`,
          filter: shadow ? `drop-shadow(${shadow})` : undefined,
        }}
      >
        {backdrop && (
          <defs>
            <clipPath id={clipIdRef.current}>
              <path ref={clipPathRef} />
            </clipPath>
          </defs>
        )}
        <path
          id={`${clipIdRef.current}-shape`}
          ref={pathRef}
          fill={fill}
          stroke={backdrop ? "none" : stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        {backdrop && (
          <foreignObject
            x={0}
            y={0}
            width="100%"
            height="100%"
            clipPath={`url(#${clipIdRef.current})`}
          >
            <div className="w-full h-full relative">{backdrop}</div>
          </foreignObject>
        )}
        {backdrop && stroke && stroke !== "none" && (
          <use
            href={`#${clipIdRef.current}-shape`}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        )}
      </svg>

      {/* Crisp undistorted inner content riding a tiny micro-sway */}
      <div
        ref={contentRef}
        className={`relative z-10 h-full w-full will-change-transform ${contentClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

