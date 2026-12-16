import { ArrowDown, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { TopoMesh } from "./TopoMesh";
import { Reveal } from "./Reveal";

export function Hero() {
  const { t } = useI18n();
  return (
    <section id="home" className="relative isolate overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="absolute inset-0 -z-10 grid-lines opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <TopoMesh className="absolute inset-0 -z-10 h-full w-[115%]" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-gradient-brand" />
              {t.hero.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-8 text-[clamp(3.4rem,10vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-foreground">
              RECLIM
              <span className="font-serif font-normal italic tracking-normal text-gradient-brand">lab</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-xl font-medium text-foreground md:text-2xl">{t.hero.subtitle}</p>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              <span className="font-serif text-2xl italic text-foreground">“</span>
              {t.hero.statement}
              <span className="font-serif text-2xl italic text-foreground">”</span>
            </p>
          </Reveal>
          <Reveal delay={400} className="mt-10 flex flex-wrap gap-4">
            <Button asChild variant="brand" size="xl">
              <a href="#framework">
                {t.hero.primary}
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild variant="brandOutline" size="xl">
              <a href="#contact">{t.hero.secondary}</a>
            </Button>
          </Reveal>
        </div>

        <Reveal delay={250} className="relative mx-auto aspect-square w-full max-w-[26rem]">
          <div className="absolute inset-0 rounded-full bg-gradient-brand opacity-25 blur-3xl" />
          <svg viewBox="0 0 400 400" className="absolute inset-0 animate-spin-slow" aria-hidden>
            <defs>
              <path id="ring-path" d="M200,200 m-185,0 a185,185 0 1,1 370,0 a185,185 0 1,1 -370,0" />
            </defs>
            <circle cx="200" cy="200" r="198" fill="none" stroke="var(--border)" />
            <text className="fill-muted-foreground text-[11px] font-semibold uppercase tracking-[0.45em]">
              <textPath href="#ring-path">
                {`Research · Innovation · Education · Action · ${t.hero.badge} · `}
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-[14%] animate-float">
            <span className="absolute inset-0 rounded-full border border-brand-blue/40 animate-pulse-ring" />
            <Logo className="relative size-full drop-shadow-2xl" />
          </div>
        </Reveal>
      </div>

      <a
        href="#pillars"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground md:flex"
      >
        {t.hero.scroll}
        <ArrowDown className="size-4 animate-bounce" />
      </a>
    </section>
  );
}
