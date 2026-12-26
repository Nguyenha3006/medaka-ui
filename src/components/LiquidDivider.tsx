import { useEffect, useLayoutEffect, useRef } from "react";
import { bindGlobalPointer, globalPointer } from "./MedakaMotion";

interface SeamNode {
  t: number; // normalized 0..1 along the divider
  d: number; // displacement perpendicular to the seam
  v: number; // spring velocity
}

export interface LiquidDividerProps {
  /** Seam direction: vertical runs top-to-bottom between left/right cards; horizontal runs left-to-right between stacked cards/sections */
  orientation?: "vertical" | "horizontal";
  /** "seam" draws a fluid droplet membrane + twin hairline right inside a card gap; "edge" fills one side with a morphing liquid wave boundary */
  variant?: "seam" | "edge";
  /** Primary stroke color for the elastic seam line */
  color?: string;
  /** Translucent fill color for the liquid droplet membrane (variant="seam") */
  membraneFill?: string;
  /** Fill color for the morphing half-plane when variant="edge" */
  edgeFill?: string;
  /** Which side receives the solid edgeFill when variant="edge" */
  edgeSide?: "start" | "end";
  /** Maximum perpendicular wave amplitude in px */
  maxAmp?: number;
  /** Gaussian width of the liquid wave bulge along the seam */
  sigma?: number;
  /** Perpendicular distance from the seam within which the cursor starts warping it */
  reach?: number;
  /** Resting stroke width of the central elastic seam */
  strokeWidth?: number;
  /** Thickness of the expanding translucent ribbon at peak deflection */
  ribbonThickness?: number;
  /** Optional className for absolute positioning inside a gap */
  className?: string;
  /** Spring stiffness (higher = snappier bounce) */
  stiffness?: number;
  /** Spring damping (0.78–0.9 = silky jelly wobble) */
  damping?: number;
  /** Subtle bead droplet at the crest of the wave when bent */
  showBead?: boolean;
}

/**
 * Interactive liquid/elastic SVG divider inspired by btdesign.studio/about.
 * - Lives directly in the gap between adjacent frames or across a section edge.
 * - Inner card content/images stay 100% crisp and undistorted.
 * - Uses a shared global pointer tracker + spring-damped Bezier nodes in rAF.
 */
export function LiquidDivider({
  orientation = "vertical",
  variant = "seam",
  color = "#b7a6e8",
  membraneFill = "rgba(183, 166, 232, 0.28)",
  edgeFill = "#ebe6f8",
  edgeSide = "end",
  maxAmp = 28,
  sigma = 108,
  reach = 96,
  strokeWidth = 1.5,
  ribbonThickness = 11,
  className = "",
  stiffness = 0.088,
  damping = 0.84,
  showBead = true,
}: LiquidDividerProps) {
  const isVertical = orientation === "vertical";
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const mainPathRef = useRef<SVGPathElement | null>(null);
  const ribbonPathRef = useRef<SVGPathElement | null>(null);
  const twinLeftRef = useRef<SVGPathElement | null>(null);
  const twinRightRef = useRef<SVGPathElement | null>(null);
  const beadRef = useRef<SVGCircleElement | null>(null);

  const nodesRef = useRef<SeamNode[]>([]);
  const lenRef = useRef(200);
  const rafRef = useRef<number | null>(null);
  const pad = Math.ceil(maxAmp + ribbonThickness + 20);

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const buildSmoothLine = (pts: { x: number; y: number }[]) => {
    const n = pts.length;
    if (n < 2) return "";
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < n - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) * 0.5;
      const my = (pts[i].y + pts[i + 1].y) * 0.5;
      d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
    }
    const last = pts[n - 1];
    d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
    return d;
  };

  const paint = () => {
    const nodes = nodesRef.current;
    const L = lenRef.current;
    if (nodes.length < 2 || L < 10) return;

    const mainPts: { x: number; y: number }[] = [];
    const sideAPts: { x: number; y: number }[] = [];
    const sideBPts: { x: number; y: number }[] = [];
    let peakIdx = 0;
    let peakMag = 0;

    for (let i = 0; i < nodes.length; i++) {
      const nd = nodes[i];
      const along = nd.t * L;
      // Pin endpoints strictly to zero so seams dock cleanly at card corners
      const endFade = Math.sin(nd.t * Math.PI);
      const disp = nd.d * endFade;
      const mag = Math.abs(disp);
      if (mag > peakMag) {
        peakMag = mag;
        peakIdx = i;
      }

      // Dynamic ribbon thickens right where the liquid wave stretches!
      const localSpread = (1.8 + Math.min(ribbonThickness, mag * 0.44)) * endFade;

      if (isVertical) {
        const cx = pad + disp;
        const cy = along;
        mainPts.push({ x: cx, y: cy });
        sideAPts.push({ x: cx - localSpread, y: cy });
        sideBPts.push({ x: cx + localSpread, y: cy });
      } else {
        const cx = along;
        const cy = pad + disp;
        mainPts.push({ x: cx, y: cy });
        sideAPts.push({ x: cx, y: cy - localSpread });
        sideBPts.push({ x: cx, y: cy + localSpread });
      }
    }

    const mainD = buildSmoothLine(mainPts);

    if (variant === "edge") {
      // Closed filled shape on one side of the morphing wave boundary
      if (isVertical) {
        const edgeX = edgeSide === "start" ? 0 : pad * 2;
        mainPathRef.current?.setAttribute(
          "d",
          `${mainD} L ${edgeX} ${L.toFixed(1)} L ${edgeX} 0 Z`
        );
      } else {
        const edgeY = edgeSide === "start" ? 0 : pad * 2;
        mainPathRef.current?.setAttribute(
          "d",
          `${mainD} L ${L.toFixed(1)} ${edgeY} L 0 ${edgeY} Z`
        );
      }
      ribbonPathRef.current?.setAttribute("d", mainD);
      twinLeftRef.current?.setAttribute("d", "");
      twinRightRef.current?.setAttribute("d", "");
    } else {
      // Liquid seam mode: droplet ribbon + central elastic stroke + subtle twin facing walls
      mainPathRef.current?.setAttribute("d", mainD);
      const revB = [...sideBPts].reverse();
      const ribbonD = `${buildSmoothLine(sideAPts)} L ${revB[0].x.toFixed(1)} ${revB[0].y.toFixed(1)} ${buildSmoothLine(revB).slice(2)} Z`;
      ribbonPathRef.current?.setAttribute("d", ribbonD);

      const wallOpacity = Math.min(0.62, peakMag / 22);
      if (twinLeftRef.current) {
        twinLeftRef.current.setAttribute("d", buildSmoothLine(sideAPts));
        twinLeftRef.current.setAttribute("stroke-opacity", (0.12 + wallOpacity * 0.65).toFixed(2));
      }
      if (twinRightRef.current) {
        twinRightRef.current.setAttribute("d", buildSmoothLine(sideBPts));
        twinRightRef.current.setAttribute("stroke-opacity", (0.12 + wallOpacity * 0.65).toFixed(2));
      }
    }

    if (beadRef.current && showBead && variant === "seam") {
      const pt = mainPts[peakIdx];
      const show = peakMag > 4.5;
      beadRef.current.setAttribute("cx", pt.x.toFixed(1));
      beadRef.current.setAttribute("cy", pt.y.toFixed(1));
      beadRef.current.setAttribute(
        "r",
        show ? Math.min(5.2, 1.8 + peakMag * 0.13).toFixed(2) : "0"
      );
      beadRef.current.setAttribute("opacity", show ? Math.min(0.9, peakMag / 16).toFixed(2) : "0");
    }
  };

  const step = () => {
    const el = wrapRef.current;
    const nodes = nodesRef.current;
    if (!el || nodes.length === 0) {
      rafRef.current = null;
      return;
    }

    const rect = el.getBoundingClientRect();
    const L = lenRef.current;
    const now = performance.now();
    if (now - globalPointer.lastDecay >= 15) {
      globalPointer.vx *= 0.89;
      globalPointer.vy *= 0.89;
      if (Math.abs(globalPointer.vx) < 0.08) globalPointer.vx = 0;
      if (Math.abs(globalPointer.vy) < 0.08) globalPointer.vy = 0;
      globalPointer.lastDecay = now;
    }

    const seamCenter = isVertical
      ? rect.left + rect.width * 0.5
      : rect.top + rect.height * 0.5;
    const ptrCross = isVertical ? globalPointer.x : globalPointer.y;
    const ptrAlong = isVertical ? globalPointer.y - rect.top : globalPointer.x - rect.left;
    const ptrVelCross = isVertical ? globalPointer.vx : globalPointer.vy;

    const perpDist = Math.abs(ptrCross - seamCenter);
    const inRange =
      globalPointer.active &&
      perpDist <= reach &&
      ptrAlong >= -sigma * 0.8 &&
      ptrAlong <= L + sigma * 0.8;

    const twoSigmaSq = 2 * sigma * sigma;
    const n = nodes.length;
    let moving = false;

    for (let i = 0; i < n; i++) {
      const nd = nodes[i];
      let target = 0;

      if (inRange) {
        const along = nd.t * L;
        const deltaAlong = along - ptrAlong;
        const bell = Math.exp(-(deltaAlong * deltaAlong) / twoSigmaSq);
        const crossFactor = Math.max(0, 1 - perpDist / reach);

        // Magnetic bow toward cursor + fluid wake whip from crossing velocity
        const pull = (ptrCross - seamCenter) * 0.68 * crossFactor;
        const whip = ptrVelCross * 1.48 * (0.45 + crossFactor * 0.75);
        // Tiny trailing counter-ripple gives organic S-wave droplet silhouette
        const ripple =
          Math.sin(deltaAlong / (sigma * 0.42)) *
          Math.min(1, Math.abs(ptrVelCross) / 14) *
          maxAmp *
          0.18 *
          Math.sign(ptrVelCross || 1);

        target = Math.max(-maxAmp, Math.min(maxAmp, (pull + whip + ripple) * bell));
      }

      // Pin endpoints completely
      if (i === 0 || i === n - 1) target = 0;

      // Neighbor tension coupling propagates waves along the liquid seam
      const prevD = i > 0 ? nodes[i - 1].d : 0;
      const nextD = i < n - 1 ? nodes[i + 1].d : 0;
      const neighborForce = ((prevD + nextD) * 0.5 - nd.d) * 0.24;

      const force = stiffness * (target - nd.d) + neighborForce;
      nd.v = (nd.v + force) * damping;
      nd.d += nd.v;

      if (
        Math.abs(nd.d - target) > 0.08 ||
        Math.abs(nd.v) > 0.05 ||
        Math.abs(target) > 0.08
      ) {
        moving = true;
      } else {
        nd.d = target;
        nd.v = 0;
      }
    }

    paint();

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

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const rebuild = () => {
      const L = isVertical ? el.offsetHeight : el.offsetWidth;
      if (L < 10) return;
      if (Math.abs(L - lenRef.current) < 1 && nodesRef.current.length > 0) return;
      lenRef.current = L;
      const segs = Math.max(12, Math.min(36, Math.round(L / 22)));
      nodesRef.current = Array.from({ length: segs + 1 }, (_, i) => ({
        t: i / segs,
        d: 0,
        v: 0,
      }));
      if (svgRef.current) {
        svgRef.current.setAttribute(
          "viewBox",
          isVertical ? `0 0 ${pad * 2} ${L}` : `0 0 ${L} ${pad * 2}`
        );
      }
      paint();
    };

    rebuild();
    const ro = new ResizeObserver(rebuild);
    ro.observe(el);
    return () => {
      ro.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isVertical, pad]);

  useEffect(() => {
    if (prefersReduced) return;
    bindGlobalPointer();

    const wakeIfNear = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const m = reach + sigma * 0.5;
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
  }, [reach, sigma, prefersReduced]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible ${className}`}
    >
      <svg
        ref={svgRef}
        className="block overflow-visible"
        style={
          isVertical
            ? {
                position: "absolute",
                top: 0,
                bottom: 0,
                left: "50%",
                width: `${pad * 2}px`,
                height: "100%",
                transform: "translateX(-50%)",
              }
            : {
                position: "absolute",
                left: 0,
                right: 0,
                top: "50%",
                height: `${pad * 2}px`,
                width: "100%",
                transform: "translateY(-50%)",
              }
        }
      >
        {variant === "seam" ? (
          <>
            <path ref={ribbonPathRef} fill={membraneFill} stroke="none" />
            <path
              ref={twinLeftRef}
              fill="none"
              stroke={color}
              strokeWidth={1}
              strokeOpacity={0.18}
              strokeLinecap="round"
            />
            <path
              ref={twinRightRef}
              fill="none"
              stroke={color}
              strokeWidth={1}
              strokeOpacity={0.18}
              strokeLinecap="round"
            />
            <path
              ref={mainPathRef}
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeOpacity={0.55}
              strokeLinecap="round"
            />
            {showBead && (
              <circle ref={beadRef} cx={0} cy={0} r={0} fill={color} opacity={0} />
            )}
          </>
        ) : (
          <>
            <path ref={mainPathRef} fill={edgeFill} stroke="none" />
            <path
              ref={ribbonPathRef}
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeOpacity={0.5}
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </div>
  );
}
