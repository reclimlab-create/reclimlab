import { useI18n } from "@/lib/i18n";
import { FrameworkDiagram } from "./FrameworkDiagram";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Framework() {
  const { t } = useI18n();
  return (
    <section id="framework" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="lg:pt-6">
          <SectionHeader index="02" eyebrow={t.framework.eyebrow} title={t.framework.title} />
          <Reveal delay={100}>
            <p className="mt-8 font-serif text-3xl italic leading-snug text-foreground">{t.framework.lead}</p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t.framework.body}</p>
          </Reveal>
          <Reveal delay={300}>
            <ol className="mt-10 grid gap-3 sm:grid-cols-3">
              {t.framework.steps.map((s, i) => (
                <li key={i} className="rounded-2xl border border-border bg-surface p-4">
                  <span className="font-serif text-xl italic text-gradient-brand">0{i + 1}</span>
                  <p className="mt-2 text-sm font-medium leading-snug text-foreground">{s}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
        <Reveal delay={150}>
          <FrameworkDiagram />
        </Reveal>
      </div>
    </section>
  );
}
