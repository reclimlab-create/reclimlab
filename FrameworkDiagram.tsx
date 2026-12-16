import { useState } from "react";
import { Layers, Map, ThermometerSun, Network, Sprout } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const ICONS = [Map, Layers, ThermometerSun, Network, Sprout];
const C = 200;
const R = 140;
const POINTS = Array.from({ length: 5 }, (_, i) => {
  const a = ((-90 + i * 72) * Math.PI) / 180;
  return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
});

export function FrameworkDiagram() {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const nodes = t.framework.nodes;
  const current = nodes[active] ?? nodes[0];

  return (
    <div className="glass relative rounded-[2rem] p-6 shadow-card md:p-8">
      <div className="flex items-center justify-between">
        <span className="eyebrow">RECLIM · Node Matrix</span>
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="size-2 animate-pulse rounded-full bg-brand-cyan" />
          {t.framework.diagramHint}
        </span>
      </div>

      <div className="relative mx-auto mt-4 aspect-square w-full max-w-[28rem]">
        <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" aria-hidden>
          <defs>
            <linearGradient id="fw-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--brand-violet)" }} />
              <stop offset="50%" style={{ stopColor: "var(--brand-blue)" }} />
              <stop offset="100%" style={{ stopColor: "var(--brand-cyan)" }} />
            </linearGradient>
          </defs>
          {[60, 100, 140, 180].map((r) => (
            <circle key={r} cx={C} cy={C} r={r} fill="none" stroke="var(--border)" strokeDasharray="2 6" />
          ))}
          {POINTS.map((p, i) =>
            POINTS.slice(i + 1).map((q, j) => (
              <line key={`${i}-${j}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="var(--border)" />
            )),
          )}
          {POINTS.map((p, i) => (
            <line
              key={i}
              x1={C}
              y1={C}
              x2={p.x}
              y2={p.y}
              stroke="url(#fw-grad)"
              strokeWidth={active === i ? 2.5 : 1.2}
              strokeDasharray="6 4"
              className="animate-dash transition-all"
              opacity={active === i ? 1 : 0.5}
            />
          ))}
          <circle cx={C} cy={C} r={44} fill="url(#fw-grad)" />
          <circle cx={C} cy={C} r={54} fill="none" stroke="url(#fw-grad)" strokeOpacity={0.4} />
          <text
            x={C}
            y={C + 5}
            textAnchor="middle"
            className="fill-primary-foreground text-[15px] font-bold tracking-[0.12em]"
          >
            RECLIM
          </text>
        </svg>

        {POINTS.map((p, i) => {
          const Icon = ICONS[i] ?? Map;
          const node = nodes[i];
          if (!node) return null;
          return (
            <button
              key={i}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              style={{ left: `${(p.x / 400) * 100}%`, top: `${(p.y / 400) * 100}%` }}
              className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
              aria-label={node.label}
            >
              <span
                className={cn(
                  "flex size-12 items-center justify-center rounded-full border bg-background shadow-card transition-all duration-300",
                  active === i
                    ? "scale-110 border-transparent bg-gradient-brand text-primary-foreground shadow-glow"
                    : "border-border text-primary group-hover:scale-105",
                )}
              >
                <Icon className="size-5" strokeWidth={1.6} />
              </span>
              <span
                className={cn(
                  "max-w-[7.5rem] text-center text-[0.68rem] font-semibold uppercase leading-tight tracking-wider transition-colors",
                  active === i ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl bg-gradient-brand-soft p-5">
        <p className="text-sm font-semibold text-foreground">
          <span className="font-serif italic text-gradient-brand">0{active + 1}</span> — {current?.label}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{current?.desc}</p>
      </div>
    </div>
  );
}
