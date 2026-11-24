import { createFileRoute } from "@tanstack/react-router";

import { SiteShell } from "@/components/site/SiteShell";
import { clinic } from "@/lib/clinic";

const title = "Политика конфиденциальности — AESTHETICA CLINIC";
const description = "Как AESTHETICA CLINIC обрабатывает и защищает персональные данные пациентов.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

const sections = [
  {
    h: "1. Общие положения",
    p: "Настоящая политика определяет порядок обработки персональных данных пользователей сайта в соответствии с Федеральным законом № 152-ФЗ «О персональных данных».",
  },
  {
    h: "2. Какие данные мы собираем",
    p: "Имя, номер телефона и предпочтительный способ связи, которые вы указываете в формах записи и обратного звонка.",
  },
  {
    h: "3. Цели обработки",
    p: "Данные используются исключительно для связи с вами, записи на консультацию или процедуру и информирования о визите.",
  },
  {
    h: "4. Хранение и защита",
    p: "Мы не передаём персональные данные третьим лицам, за исключением случаев, предусмотренных законодательством РФ, и принимаем меры для их защиты.",
  },
  {
    h: "5. Ваши права",
    p: "Вы можете в любой момент отозвать согласие на обработку данных, связавшись с клиникой по телефону или в мессенджере.",
  },
];

function Privacy() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <p className="eyebrow text-muted-foreground">Документы</p>
        <h1 className="display mt-6 border-b border-foreground pb-10 text-[clamp(2.5rem,7vw,6.5rem)]">
          Политика конфиденциальности
        </h1>
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <p className="text-sm text-muted-foreground md:col-span-4">{clinic.legal}</p>
          <div className="space-y-10 md:col-span-8">
            {sections.map((s) => (
              <div key={s.h} className="border-b border-border pb-8">
                <h2 className="font-display text-2xl uppercase tracking-wide">{s.h}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
