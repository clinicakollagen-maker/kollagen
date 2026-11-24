import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Contacts } from "@/components/site/Contacts";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { SiteShell } from "@/components/site/SiteShell";

const title = "AESTHETICA CLINIC — эстетическая косметология в Москве";
const description =
  "Инъекционная и аппаратная косметология, уход и контурная пластика. Врачи с опытом от 8 лет, оригинальные препараты, прозрачные цены.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteShell>
      <Hero />
      <Services />
      <About />
      <Contacts />
    </SiteShell>
  );
}
