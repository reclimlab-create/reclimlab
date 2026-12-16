import { describe, expect, it } from "vitest";
import { DEFAULT_LANG, dictionaries } from "@/lib/i18n";
import { buildMailto, CONTACT_EMAIL, validateContact } from "@/lib/contact";
import { SOCIAL_LINKS } from "@/lib/social";

function shape(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === "object")
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]));
  return typeof v;
}

describe("language", () => {
  it("defaults to English", () => {
    expect(DEFAULT_LANG).toBe("en");
  });
  it("Spanish translates every English text", () => {
    expect(shape(dictionaries.es)).toEqual(shape(dictionaries.en));
  });
});

describe("contact form", () => {
  const valid = { name: "Ana", email: "ana@kit.edu", org: "", interest: "workshops" as const, message: "Hello, workshop info please" };
  it("sends inquiries to info@reclimlab.com", () => {
    expect(CONTACT_EMAIL).toBe("info@reclimlab.com");
    expect(buildMailto({ ...valid, interestLabel: "Workshops" })).toMatch(/^mailto:info@reclimlab\.com\?/);
  });
  it("requires an area of interest", () => {
    expect(validateContact({ ...valid, interest: "" }).interest).toBe(true);
    expect(validateContact(valid)).toEqual({});
  });
});

describe("social profiles", () => {
  it("links the RECLIMLAB LinkedIn company page", () => {
    expect(SOCIAL_LINKS.linkedin).toBe("https://www.linkedin.com/company/reclimlab/");
  });
  it("links the RECLIMLAB Instagram profile", () => {
    expect(SOCIAL_LINKS.instagram).toBe("https://www.instagram.com/reclimlab/");
  });
});
