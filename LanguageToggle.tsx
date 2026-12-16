import { useI18n, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className, long = false }: { className?: string; long?: boolean }) {
  const { lang, setLang } = useI18n();
  const options: { value: Lang; short: string; full: string }[] = [
    { value: "en", short: "EN", full: "English" },
    { value: "es", short: "ES", full: "Español" },
  ];
  return (
    <div
      role="group"
      aria-label="Language"
      className={cn("relative inline-flex rounded-full border border-border bg-surface p-0.5", className)}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-gradient-brand shadow-glow transition-transform duration-300",
          lang === "es" && "translate-x-full",
        )}
      />
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => setLang(o.value)}
          aria-pressed={lang === o.value}
          className={cn(
            "relative z-10 flex-1 rounded-full px-3 py-1 text-xs font-semibold tracking-wider transition-colors",
            long && "px-4 text-sm tracking-normal",
            lang === o.value ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {long ? o.full : o.short}
        </button>
      ))}
    </div>
  );
}
