import { FlaskConical, GraduationCap, Lightbulb, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const ICONS = [FlaskConical, Lightbulb, GraduationCap, Zap];

export function Pillars() {
  const { t } = useI18n();
  return (
    <section id="pillars" className="relative bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader index="01" eyebrow={t.pillars.eyebrow} title={t.pillars.title} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.pillars.items.map((p, i) => {
            const Icon = ICONS[i] ?? FlaskConical;
            return (
              <Reveal key={i} delay={i * 90}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-brand" />
                  <span className="absolute -right-10 -top-10 size-32 rounded-full bg-gradient-brand-soft transition-transform duration-700 group-hover:scale-150" />
                  <div className="relative flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-brand-soft text-primary">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </span>
                    <span className="font-serif text-2xl italic text-muted-foreground/60">0{i + 1}</span>
                  </div>
                  <h3 className="relative mt-10 text-xl font-semibold text-foreground">{p.title}</h3>
                  <p className="relative mt-3 leading-relaxed text-muted-foreground">{p.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
