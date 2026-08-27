import { useEffect, useRef } from "react";

// An ambient, ever-so-slightly-lagging liquid gradient field that drifts
// toward the cursor. Three blobs are merged with an SVG "goo" filter so
// they melt into and separate from each other like fluid rather than
// three overlapping circles. Respects prefers-reduced-motion.
export default function LiquidField() {
  const wrapRef = useRef(null);
  const blobRefs = [useRef(null), useRef(null), useRef(null)];
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef([
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    { x: 0, y: 0 },
  ]);
  const raf = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = window.innerWidth;
    const h = window.innerHeight;
    target.current = { x: w * 0.5, y: h * 0.35 };
    pos.current = [
      { x: w * 0.3, y: h * 0.25 },
      { x: w * 0.7, y: h * 0.45 },
      { x: w * 0.5, y: h * 0.7 },
    ];

    if (reduceMotion) return;

    const handleMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
    };
    const handleTouch = (e) => {
      if (e.touches && e.touches[0]) {
        target.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("touchmove", handleTouch, { passive: true });

    // Each blob follows with its own lag + offset, producing a liquid trail.
    const lags = [0.045, 0.03, 0.02];
    const offsets = [
      { x: -60, y: -30 },
      { x: 90, y: 40 },
      { x: -20, y: 110 },
    ];

    const tick = () => {
      pos.current = pos.current.map((p, i) => {
        const tx = target.current.x + offsets[i].x;
        const ty = target.current.y + offsets[i].y;
        return {
          x: p.x + (tx - p.x) * lags[i],
          y: p.y + (ty - p.y) * lags[i],
        };
      });

      blobRefs.forEach((ref, i) => {
        if (ref.current) {
          ref.current.style.transform = `translate3d(${pos.current[i].x}px, ${pos.current[i].y}px, 0)`;
        }
      });

      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("touchmove", handleTouch);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ filter: "url(#liquid-goo)" }}
    >
      <svg width="0" height="0">
        <defs>
          <filter id="liquid-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="26" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
          </filter>
        </defs>
      </svg>

      <div
        ref={blobRefs[0]}
        className="absolute h-72 w-72 rounded-full opacity-[0.16] mix-blend-screen"
        style={{ background: "radial-gradient(circle, var(--color-signal) 0%, transparent 70%)" }}
      />
      <div
        ref={blobRefs[1]}
        className="absolute h-64 w-64 rounded-full opacity-[0.13] mix-blend-screen"
        style={{ background: "radial-gradient(circle, var(--color-amber) 0%, transparent 70%)" }}
      />
      <div
        ref={blobRefs[2]}
        className="absolute h-56 w-56 rounded-full opacity-[0.10] mix-blend-screen"
        style={{ background: "radial-gradient(circle, var(--color-signal) 0%, transparent 70%)" }}
      />
    </div>
  );
}
