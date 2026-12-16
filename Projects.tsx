import { useState } from "react";
import { ArrowUpRight, Building2, Cpu, Leaf, Users, Waves } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

type Tag = "lab" | "pilot" | "rd";
const META: { tag: Tag; icon: typeof Building2; span: string }[] = [
  { tag: "lab", icon: Building2, span: "md:col-span-2 md:row-span-2" },
  { tag: "pilot", icon: Waves, span: "" },
  { tag: "rd", icon: Cpu, span: "" },
  { tag: "rd", icon: Leaf, span: "" },
  { tag: "pilot", icon: Users, span: "" },
];

export function Projects() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Tag | "all">("all");
  const filters: (Tag | "all")[] = ["all", "lab", "pilot", "rd"];

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader index="04" eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />
          <Reveal className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all",
                  filter === f
                    ? "border-transparent bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                )}
              >
                {f === "all" ? t.projects.all : t.projects.tags[f]}
              </button>
            ))}
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[minmax(15rem,auto)] gap-5 md:grid-cols-4">
          {t.projects.items.map((p, i) => {
            const meta = META[i];
            if (!meta) return null;
            const { tag, icon: Icon, span } = meta;
            const dim = filter !== "all" && filter !== tag;
            const featured = i === 0;
            return (
              <Reveal key={i} delay={i * 80} className={cn(span)}>
                <article
                  className={cn(
                    "group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border p-7 transition-all duration-500",
                    featured ? "bg-gradient-brand text-primary-foreground shadow-glow" : "bg-card shadow-card hover:-translate-y-1 hover:shadow-glow",
                    dim && "scale-[0.98] opacity-30 saturate-0",
                  )}
                >
                  {featured && <div className="absolute inset-0 grid-lines opacity-20" />}
                  <div className="relative flex items-start justify-between">
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em]",
                        featured ? "bg-background/20 text-primary-foreground" : "bg-gradient-brand-soft text-primary",
                      )}
                    >
                      {t.projects.tags[tag]}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1",
                        featured ? "text-primary-foreground" : "text-muted-foreground",
                      )}
                    />
                  </div>
                  <div className="relative mt-10">
                    <Icon
                      className={cn("mb-5", featured ? "size-10 text-primary-foreground/90" : "size-7 text-primary")}
                      strokeWidth={1.4}
                    />
                    <h3 className={cn("font-semibold leading-tight", featured ? "text-3xl md:text-4xl" : "text-xl")}>
                      {p.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-3 leading-relaxed",
                        featured ? "max-w-md text-lg text-primary-foreground/85" : "text-sm text-muted-foreground",
                      )}
                    >
                      {p.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
