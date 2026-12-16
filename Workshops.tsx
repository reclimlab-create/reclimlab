import { ArrowRight, CalendarClock } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Workshops({ onRequest }: { onRequest: () => void }) {
  const { t } = useI18n();
  return (
    <section id="workshops" className="bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader index="05" eyebrow={t.workshops.eyebrow} title={t.workshops.title} subtitle={t.workshops.subtitle} />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {t.workshops.topics.map((topic, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className="border-gradient group flex h-full min-h-40 flex-col justify-between rounded-3xl bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                <span className="font-serif text-3xl italic text-gradient-brand">0{i + 1}</span>
                <p className="mt-6 text-base font-semibold leading-snug text-foreground">{topic}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="glass mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl p-7 md:flex-row md:items-center md:p-9">
            <div className="flex items-start gap-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow">
                <CalendarClock className="size-5" />
              </span>
              <div>
                <p className="text-lg font-semibold text-foreground">{t.workshops.calloutTitle}</p>
                <p className="mt-1 text-muted-foreground">{t.workshops.calloutText}</p>
              </div>
            </div>
            <Button variant="brand" size="xl" onClick={onRequest}>
              {t.workshops.cta}
              <ArrowRight />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
