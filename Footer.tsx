import { useState } from "react";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { CONTACT_EMAIL } from "@/lib/contact";
import { SOCIAL_LINKS } from "@/lib/social";
import { Logo, Wordmark } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { LegalDialog, type LegalKind } from "./LegalDialog";

export function Footer() {
  const { t } = useI18n();
  const [legal, setLegal] = useState<LegalKind>(null);
  const socials = [
    { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: Linkedin },
    { label: "Instagram", href: SOCIAL_LINKS.instagram, icon: Instagram },
    { label: "Email", href: `mailto:${CONTACT_EMAIL}`, icon: Mail },
  ];

  return (
    <footer className="relative border-t border-border bg-surface">
      <div className="h-1 bg-gradient-brand" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <div className="flex items-center gap-4">
            <Logo className="size-14" />
            <div>
              <Wordmark className="text-lg" />
              <p className="mt-1 text-sm text-muted-foreground">{t.footer.tagline}</p>
            </div>
          </div>
          <p className="mt-8 font-serif text-2xl italic text-gradient-brand">{t.footer.motto}</p>
        </div>

        <div>
          <p className="eyebrow">{t.footer.connect}</p>
          <ul className="mt-5 space-y-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  <span className="flex size-9 items-center justify-center rounded-full border border-border bg-background transition-all group-hover:border-transparent group-hover:bg-gradient-brand group-hover:text-primary-foreground">
                    <Icon className="size-4" />
                  </span>
                  {label === "Email" ? CONTACT_EMAIL : label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">{t.footer.language}</p>
          <LanguageToggle long className="mt-5" />
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:px-8">
          <p>
            © {new Date().getFullYear()} RECLIMLAB. {t.footer.rights}
          </p>
          <div className="flex gap-6">
            <button type="button" onClick={() => setLegal("impressum")} className="hover:text-foreground">
              {t.footer.legal}
            </button>
            <button type="button" onClick={() => setLegal("privacy")} className="hover:text-foreground">
              {t.footer.privacy}
            </button>
          </div>
        </div>
      </div>
      <LegalDialog kind={legal} onClose={() => setLegal(null)} />
    </footer>
  );
}
