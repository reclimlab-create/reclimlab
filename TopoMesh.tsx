import { useMemo } from "react";
import { cn } from "@/lib/utils";

/** Generative topographic contour lines in the brand gradient. */
export function TopoMesh({ className, lines = 22 }: { className?: string; lines?: number }) {
  const paths = useMemo(() => {
    const out: string[] = [];
    for (let i = 0; i < lines; i++) {
      const base = 40 + i * 34;
      let d = "";
      for (let x = -50; x <= 1650; x += 25) {
        const y =
          base +
          Math.sin(x / 160 + i * 0.45) * (26 + i * 1.2) +
          Math.sin(x / 63 + i * 0.9) * 7 +
          Math.cos(x / 310 - i * 0.3) * 30;
        d += `${x === -50 ? "M" : "L"}${x},${y.toFixed(1)} `;
      }
      out.push(d);
    }
    return out;
  }, [lines]);

  return (
    <svg
      aria-hidden
      viewBox="0 0 1600 800"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none", className)}
    >
      <defs>
        <linearGradient id="topo-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--brand-violet)" }} />
          <stop offset="50%" style={{ stopColor: "var(--brand-blue)" }} />
          <stop offset="100%" style={{ stopColor: "var(--brand-cyan)" }} />
        </linearGradient>
        <radialGradient id="topo-fade" cx="65%" cy="45%" r="70%">
          <stop offset="0%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="topo-mask">
          <rect width="1600" height="800" fill="url(#topo-fade)" />
        </mask>
      </defs>
      <g mask="url(#topo-mask)" className="animate-topo">
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="url(#topo-grad)"
            strokeWidth={i % 5 === 0 ? 1.4 : 0.8}
            strokeOpacity={i % 5 === 0 ? 0.55 : 0.3}
          />
        ))}
      </g>
    </svg>
  );
}
