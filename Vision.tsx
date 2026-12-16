import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { TopoMesh } from "./TopoMesh";

export function Vision() {
  const { t } = useI18n();
  return (
    <section id="vision" className="relative isolate overflow-hidden border-y border-border bg-surface py-28 md:py-40">
      <TopoMesh className="absolute inset-0 -z-10 h-full w-full opacity-50" lines={18} />
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
        <Reveal>
          <span className="eyebrow">
            <span className="font-serif text-base normal-case italic tracking-normal text-gradient-brand">03</span>
            {"  ·  "}
            {t.vision.eyebrow}
          </span>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-10 text-[clamp(2rem,5vw,4rem)] font-medium leading-[1.12] tracking-[-0.02em] text-foreground">
            {t.vision.before}
            <span className="font-serif font-normal italic text-gradient-brand">{t.vision.highlight}</span>
            {t.vision.after}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
