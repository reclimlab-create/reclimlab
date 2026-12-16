import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LanguageProvider } from "@/lib/i18n";
import type { Interest } from "@/lib/contact";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Pillars } from "@/components/site/Pillars";
import { Framework } from "@/components/site/Framework";
import { Vision } from "@/components/site/Vision";
import { Projects } from "@/components/site/Projects";
import { Workshops } from "@/components/site/Workshops";
import { Research } from "@/components/site/Research";
import { Founder } from "@/components/site/Founder";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

const TITLE = "RECLIMLAB — Innovation Lab for Resilient Climate Urbanism";
const DESCRIPTION =
  "RECLIMLAB connects research, innovation, education and action to advance resilient, regenerative and future-ready cities through the RECLIM Framework.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  const [interest, setInterest] = useState<Interest | "">("");

  const requestWorkshop = () => {
    setInterest("workshops");
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <Pillars />
        <Framework />
        <Vision />
        <Projects />
        <Workshops onRequest={requestWorkshop} />
        <Research />
        <Founder />
        <Contact interest={interest} onInterestChange={setInterest} />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
