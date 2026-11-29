import { createFileRoute } from "@tanstack/react-router";

import { SiteShell } from "@/components/site/SiteShell";
import { usePageTransition } from "@/components/site/transition-context";
import { ArrowLeft } from "lucide-react";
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
  const { navigateWithTransition } = usePageTransition();

  return (
    <SiteShell>
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <button
          type="button"
          onClick={() => navigateWithTransition("/")}
          className="slot mb-10 flex h-12 cursor-pointer items-center gap-3 rounded-2xl px-5 text-sm font-semibold transition-colors hover:bg-graphite"
        >
          <ArrowLeft className="h-4 w-4" /> Вернуться на главную
        </button>
        <p className="micro flex items-center gap-3 text-muted-foreground"> Документы
        </p>
        <h1 className="display mt-6 text-[clamp(2.5rem,6.5vw,6rem)]">Политика конфиденциальности</h1>
        <div className="mt-12 grid gap-3 md:grid-cols-12">
          <div className="module rounded-[32px] p-6 md:col-span-4 md:p-8">
            <p className="micro flex items-center gap-2 text-steel"> Реквизиты
            </p>
            <p className="num mt-5 text-xs leading-relaxed text-steel">{clinic.legal}</p>
          </div>
          <div className="module rounded-[32px] p-6 md:col-span-8 md:p-10">
            <div className="divide-y divide-hairline">
              {sections.map((s) => (
                <div key={s.h} className="py-7 first:pt-0 last:pb-0">
                  <h2 className="text-xl font-semibold tracking-tight md:text-2xl">{s.h}</h2>
                  <p className="mt-3 leading-relaxed text-steel">{s.p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
