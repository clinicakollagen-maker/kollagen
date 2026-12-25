import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Contacts } from "@/components/site/Contacts";
import { Hero } from "@/components/site/Hero";
import { ServiceExplorer } from "@/components/site/ServiceExplorer";
import { Services } from "@/components/site/Services";
import { SiteShell } from "@/components/site/SiteShell";
import { Specialists } from "@/components/site/Specialists";

const title = "КОЛЛАГЕН — центр эстетической и врачебной косметологии в Хабаровске";
const description =
  "Инъекционная и аппаратная косметология, чистки, пилинги и контурная пластика. Врачи с опытом от 12 лет, оригинальные препараты, прозрачные цены.";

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
      <ServiceExplorer />
      <Specialists />
      <About />
      <Contacts />
    </SiteShell>
  );
}
