import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const SPANS = [
  "lg:col-span-2 lg:row-span-2",
  "",
  "",
  "lg:col-span-2",
  "lg:col-span-2",
  "",
  "lg:col-span-2",
  "",
];

export function Research() {
  const { t } = useI18n();
  return (
    <section id="research" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader index="06" eyebrow={t.research.eyebrow} title={t.research.title} subtitle={t.research.subtitle} />
        <div className="mt-14 grid auto-rows-[8.5rem] grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-5">
          {t.research.topics.map((topic, i) => (
            <Reveal key={i} delay={i * 50} className={cn("bg-background", SPANS[i])}>
              <div
                className={cn(
                  "group relative flex h-full flex-col justify-between p-5 transition-colors duration-500 hover:bg-gradient-brand-soft",
                  i === 0 && "bg-gradient-brand-soft",
                )}
              >
                <span className="text-[0.65rem] font-semibold tracking-[0.2em] text-muted-foreground">
                  R/{String(i + 1).padStart(2, "0")}
                </span>
                <p
                  className={cn(
                    "font-semibold leading-tight text-foreground transition-transform duration-500 group-hover:translate-x-1",
                    i === 0 ? "text-3xl md:text-4xl" : "text-base md:text-lg",
                  )}
                >
                  {topic}
                </p>
                <span className="absolute right-5 top-5 size-1.5 rounded-full bg-gradient-brand opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
