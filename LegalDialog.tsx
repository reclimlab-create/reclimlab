import { useI18n } from "@/lib/i18n";
import { CONTACT_EMAIL } from "@/lib/contact";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export type LegalKind = "impressum" | "privacy" | null;

export function LegalDialog({ kind, onClose }: { kind: LegalKind; onClose: () => void }) {
  const { t } = useI18n();
  const l = t.legal;
  return (
    <Dialog open={kind !== null} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto rounded-3xl">
        {kind === "impressum" && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">{l.impressumTitle}</DialogTitle>
              <DialogDescription>{l.impressumIntro}</DialogDescription>
            </DialogHeader>
            <dl className="space-y-5 text-sm leading-relaxed">
              <div>
                <dt className="eyebrow">{l.responsible}</dt>
                <dd className="mt-1 text-foreground">Leslie Janina Mena Alanoca — RECLIMLAB</dd>
              </div>
              <div>
                <dt className="eyebrow">{l.address}</dt>
                <dd className="mt-1 text-foreground">{l.addressValue}</dd>
              </div>
              <div>
                <dt className="eyebrow">{l.contactLabel}</dt>
                <dd className="mt-1">
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline-offset-4 hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">{l.disclaimerTitle}</dt>
                <dd className="mt-1 text-muted-foreground">{l.disclaimer}</dd>
              </div>
            </dl>
          </>
        )}
        {kind === "privacy" && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">{l.privacyTitle}</DialogTitle>
              <DialogDescription>RECLIMLAB</DialogDescription>
            </DialogHeader>
            <div className="space-y-5 text-sm leading-relaxed">
              {l.privacySections.map((s, i) => (
                <div key={i}>
                  <h3 className="font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-1 text-muted-foreground">{s.text}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
