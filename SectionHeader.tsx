import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  className,
  align = "left",
}: {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <div className={cn("flex items-center gap-3", align === "center" && "justify-center")}>
        <span className="font-serif text-lg italic text-gradient-brand">{index}</span>
        <span className="h-px w-10 bg-gradient-brand" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{subtitle}</p>}
    </Reveal>
  );
}
