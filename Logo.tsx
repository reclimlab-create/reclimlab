import logo from "@/assets/reclimlab-logo.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt="RECLIMLAB logo"
      width={640}
      height={640}
      className={cn("select-none", className)}
      draggable={false}
    />
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-semibold tracking-[0.18em] text-foreground", className)}>
      RECLIM
      <span className="ml-0.5 font-serif text-[1.15em] font-normal italic tracking-normal text-gradient-brand">
        lab
      </span>
    </span>
  );
}
