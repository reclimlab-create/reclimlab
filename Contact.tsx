import { useState, type FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { buildMailto, CONTACT_EMAIL, INTERESTS, validateContact, type ContactErrors, type Interest } from "@/lib/contact";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Contact({
  interest,
  onInterestChange,
}: {
  interest: Interest | "";
  onInterestChange: (v: Interest) => void;
}) {
  const { t } = useI18n();
  const c = t.contact;
  const [form, setForm] = useState({ name: "", email: "", org: "", message: "" });
  const [errors, setErrors] = useState<ContactErrors>({});

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const data = { ...form, interest };
    const errs = validateContact(data);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    window.location.href = buildMailto({ ...data, interestLabel: c.interests[interest as Interest] });
    toast.success(c.successTitle, { description: c.successText });
  };

  const field = "h-12 rounded-xl border-input bg-background px-4 text-base focus-visible:ring-2";
  const err = (k: keyof ContactErrors) =>
    errors[k] && <p className="mt-1.5 text-sm text-destructive">{c.errors[k]}</p>;

  return (
    <section id="contact" className="relative isolate overflow-hidden py-24 md:py-32">
      <div className="absolute -left-40 top-20 -z-10 size-[32rem] rounded-full bg-gradient-brand opacity-15 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeader index="08" eyebrow={c.eyebrow} title={c.title} subtitle={c.subtext} />
          <Reveal delay={150}>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group mt-10 inline-flex items-center gap-4 rounded-2xl border border-border bg-card p-4 pr-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-glow"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
                <Mail className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-muted-foreground">{c.direct}</span>
                <span className="font-semibold text-foreground">{CONTACT_EMAIL}</span>
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <form onSubmit={onSubmit} noValidate className="glass rounded-[2rem] p-6 shadow-card md:p-10">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <Label htmlFor="name">{c.name} *</Label>
                <Input id="name" className={`mt-2 ${field}`} placeholder={c.namePh} value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} />
                {err("name")}
              </div>
              <div>
                <Label htmlFor="email">{c.email} *</Label>
                <Input id="email" type="email" className={`mt-2 ${field}`} placeholder={c.emailPh} value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!errors.email} />
                {err("email")}
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="org">{c.org}</Label>
                <Input id="org" className={`mt-2 ${field}`} placeholder={c.orgPh} value={form.org}
                  onChange={(e) => setForm({ ...form, org: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="interest">{c.interest} *</Label>
                <Select value={interest} onValueChange={(v) => onInterestChange(v as Interest)}>
                  <SelectTrigger id="interest" className={`mt-2 w-full ${field}`} aria-invalid={!!errors.interest}>
                    <SelectValue placeholder={c.interestPh} />
                  </SelectTrigger>
                  <SelectContent>
                    {INTERESTS.map((k) => (
                      <SelectItem key={k} value={k}>
                        {c.interests[k]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {err("interest")}
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="message">{c.message} *</Label>
                <Textarea id="message" rows={5} className="mt-2 rounded-xl border-input bg-background px-4 py-3 text-base"
                  placeholder={c.messagePh} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })} aria-invalid={!!errors.message} />
                {err("message")}
              </div>
            </div>
            <Button type="submit" variant="brand" size="xl" className="mt-8 w-full md:w-auto">
              {c.submit}
              <Send />
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
