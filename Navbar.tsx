import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Logo, Wordmark } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";

const SECTIONS = ["home", "framework", "workshops", "projects", "research", "about", "contact"] as const;

export function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const label = (id: (typeof SECTIONS)[number]) => t.nav[id];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "glass border-x-0 border-t-0 py-2" : "border-b border-transparent py-4",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label="RECLIMLAB — Home">
          <Logo className="size-10 transition-transform duration-500 hover:rotate-12 md:size-11" />
          <Wordmark className="hidden text-sm sm:inline" />
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={cn(
                  "relative rounded-full px-3 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors",
                  active === id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {label(id)}
                <span
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-gradient-brand transition-transform duration-300",
                    active === id ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <Button asChild variant="brandOutline" size="sm" className="hidden h-9 px-4 md:inline-flex">
            <a href="#contact">{t.nav.join}</a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full xl:hidden" aria-label={t.nav.menu}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-background">
              <SheetTitle className="flex items-center gap-3">
                <Logo className="size-9" />
                <Wordmark className="text-sm" />
              </SheetTitle>
              <ul className="mt-10 flex flex-col gap-1">
                {SECTIONS.map((id, i) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 rounded-xl px-3 py-3 text-lg font-medium text-foreground transition-colors hover:bg-accent"
                    >
                      <span className="font-serif text-sm italic text-gradient-brand">0{i + 1}</span>
                      {label(id)}
                    </a>
                  </li>
                ))}
              </ul>
              <Button asChild variant="brand" size="xl" className="mt-8 w-full">
                <a href="#contact" onClick={() => setOpen(false)}>
                  {t.nav.join}
                </a>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
