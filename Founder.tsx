import { GraduationCap, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import portrait from "@/assets/leslie-mena-portrait.png.asset.json";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Founder() {
  const { t } = useI18n();
  const f = t.founder;
  return (
    <section id="about" className="bg-surface py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <div className="relative mx-auto max-w-sm lg:sticky lg:top-28">
            <div className="border-gradient relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-brand-soft">
              <img src={portrait.url} alt={f.name} className="absolute inset-0 size-full object-cover" />
              <div className="grid-lines absolute inset-0 opacity-15" />
            </div>
            <Logo className="absolute -bottom-6 -right-6 size-24 drop-shadow-xl" />
          </div>
        </Reveal>

        <div>
          <SectionHeader index="07" eyebrow={f.eyebrow} title={f.name} />
          <Reveal delay={100}>
            <p className="mt-5 font-serif text-2xl italic leading-snug text-gradient-brand">{f.role}</p>
          </Reveal>
          <div className="mt-10 space-y-5">
            {f.bio.map((p, i) => (
              <Reveal key={i} delay={150 + i * 60}>
                <p className="text-lg leading-relaxed text-muted-foreground first:text-foreground">{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={400}>
            <dl className="mt-12 grid gap-4 sm:grid-cols-3">
              {f.credentials.map((c, i) => (
                <div key={i} className="rounded-2xl border border-border bg-card p-5 shadow-card">
                  {i < 2 ? (
                    <GraduationCap className="size-5 text-primary" strokeWidth={1.6} />
                  ) : (
                    <MapPin className="size-5 text-primary" strokeWidth={1.6} />
                  )}
                  <dt className="mt-4 text-sm font-semibold leading-snug text-foreground">{c.label}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{c.org}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
