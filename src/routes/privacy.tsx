import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Phone, Send } from "lucide-react";

import { SiteShell } from "@/components/site/SiteShell";
import { usePageTransition } from "@/components/site/transition-context";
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
    title: "Общие положения",
    body: [
      `Настоящая Политика конфиденциальности описывает, как ${clinic.name} собирает, использует и защищает персональные данные посетителей сайта.`,
      "Документ составлен в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных» и применяется ко всем формам на сайте: записи на приём, обратного звонка и подбора процедуры.",
    ],
  },
  {
    title: "Какие данные мы собираем",
    body: [
      "Имя, номер телефона и предпочтительный способ связи, которые вы указываете в формах. Для записи также сохраняются выбранная процедура, дата и время визита.",
      "Обезличенные технические данные: тип устройства, браузер, страницы просмотра. Они помогают нам понимать, какие разделы сайта полезны, и не позволяют идентифицировать вас лично.",
    ],
  },
  {
    title: "Цели обработки",
    body: [
      "Мы используем данные, чтобы связаться с вами, подтвердить запись, напомнить о визите и ответить на вопросы о процедурах и подготовке к ним.",
      "Мы не используем ваши контакты для навязчивых рассылок: информационные сообщения отправляются только с вашего согласия, которое можно отозвать в любой момент.",
    ],
  },
  {
    title: "Правовые основания",
    body: [
      "Обработка выполняется на основании вашего согласия, выраженного при отправке формы, а также для исполнения договора об оказании медицинских услуг и выполнения требований законодательства.",
    ],
  },
  {
    title: "Хранение и защита",
    body: [
      "Данные хранятся на защищённых серверах на территории Российской Федерации. Доступ к ним имеют только сотрудники, которым он необходим для записи и сопровождения визита.",
      "Мы применяем организационные и технические меры: ограничение доступа, шифрование канала передачи и журналирование операций. Срок хранения — не дольше, чем этого требуют цели обработки или закон.",
    ],
  },
  {
    title: "Передача третьим лицам",
    body: [
      "Мы не продаём и не передаём ваши данные третьим лицам в маркетинговых целях. Передача возможна только сервисам, которые обеспечивают работу сайта и связи с вами, — в объёме, необходимом для их функций, — либо по законному требованию уполномоченных органов.",
    ],
  },
  {
    title: "Ваши права",
    body: [
      "Вы вправе запросить сведения об обработке своих данных, потребовать их уточнения, блокирования или удаления, а также отозвать согласие на обработку.",
      "Для этого достаточно связаться с клиникой по телефону или в мессенджере. Мы отвечаем на обращения в течение 30 дней с момента получения запроса.",
    ],
  },
  {
    title: "Файлы cookie и аналитика",
    body: [
      "Сайт использует необходимые cookie, чтобы формы и запись работали корректно, и обезличенную статистику посещений. Вы можете ограничить cookie в настройках браузера — часть функций при этом может стать недоступной.",
    ],
  },
  {
    title: "Изменения политики",
    body: [
      "Мы можем обновлять Политику, если меняются процессы обработки данных или требования закона. Актуальная редакция всегда опубликована на этой странице с указанием даты.",
    ],
  },
] as const;

function BackHomeButton() {
  const { navigateWithTransition } = usePageTransition();

  return (
    <button
      type="button"
      onClick={() => navigateWithTransition("/")}
      aria-label="Вернуться на главную"
      className="group flex h-12 shrink-0 items-center rounded-full border border-border bg-background pl-1 pr-1 text-foreground transition-colors duration-500 hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4 focus-visible:ring-offset-canvas focus-visible:outline-none motion-reduce:transition-none"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
        <ArrowLeft className="h-4 w-4 transition-transform duration-500 group-hover:-translate-x-0.5 motion-reduce:transition-none" />
      </span>
      <span className="grid max-w-0 grid-cols-1 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-500 group-hover:max-w-[12rem] group-hover:opacity-100 group-focus-visible:max-w-[12rem] group-focus-visible:opacity-100 motion-reduce:transition-none">
        <span className="px-4">На главную</span>
      </span>
    </button>
  );
}

function Privacy() {
  return (
    <SiteShell showHeader={false}>
      <article className="mx-auto max-w-[1440px] px-5 pb-24 pt-10 md:px-10 md:pb-32 md:pt-14">
        <div className="flex items-start justify-between gap-6">
          <p className="micro flex items-center gap-3 pt-3 text-muted-foreground">
            <span className="h-px w-8 bg-current opacity-40" />
            Документы
          </p>
          <BackHomeButton />
        </div>

        <header className="mt-14 md:mt-20">
          <h1 className="display break-words text-[clamp(1.625rem,8.5vw,7rem)]">
            Политика конфиденциальности
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-[1.7] text-muted-foreground">
            Красота начинается с доверия. Здесь мы простыми словами объясняем, какие данные вы нам
            доверяете, зачем они нужны и как мы их защищаем.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span className="slot micro inline-flex h-9 items-center rounded-full px-4 text-muted-foreground">
              Редакция от 30 ноября 2026
            </span>
            <span className="slot micro inline-flex h-9 items-center rounded-full px-4 text-muted-foreground">
              152-ФЗ
            </span>
          </div>
        </header>

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-16">
          <aside className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <div className="module rounded-[28px] p-7 md:p-8">
                <p className="micro uppercase tracking-[0.22em] text-steel">Оператор</p>
                <p className="mt-3 text-lg font-semibold">{clinic.name}</p>
                <p className="num mt-4 text-xs leading-relaxed text-steel">{clinic.legal}</p>
                <div className="mt-7 h-px bg-gradient-to-r from-transparent via-hairline to-transparent" />
                <p className="micro mt-7 uppercase tracking-[0.22em] text-steel">Связаться</p>
                <a
                  href={clinic.phoneHref}
                  className="num mt-3 block text-lg transition-opacity hover:opacity-60 focus-visible:ring-2 focus-visible:ring-lumen focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian focus-visible:outline-none"
                >
                  {clinic.phone}
                </a>
                <p className="mt-1 text-sm text-steel">{clinic.hours}</p>
                <a
                  href={clinic.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm text-steel underline-offset-4 transition-colors hover:text-lumen hover:underline focus-visible:ring-2 focus-visible:ring-lumen focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian focus-visible:outline-none"
                >
                  <Send className="h-4 w-4" /> Написать в Telegram
                </a>
              </div>
            </div>
          </aside>

          <div className="md:col-span-8">
            {sections.map((section, index) => (
              <section key={section.title} className="pt-10 first:pt-0 md:pt-12">
                <p className="micro uppercase tracking-[0.22em] text-muted-foreground">
                  Раздел {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 text-xl font-semibold tracking-tight md:text-2xl">
                  {section.title}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="mt-4 text-lg leading-[1.7] text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
                <div className="mt-10 h-px bg-gradient-to-r from-transparent via-border to-transparent md:mt-12" />
              </section>
            ))}

            <div className="module mt-2 rounded-[28px] p-7 md:mt-4 md:p-9">
              <p className="micro uppercase tracking-[0.22em] text-steel">Вопросы по данным</p>
              <h2 className="display mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)]">
                Напишите нам — ответим бережно.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-steel">
                Запрос на доступ, исправление или удаление данных обрабатываем в течение 30 дней.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={clinic.phoneHref}
                  className="lumen inline-flex h-12 items-center gap-2 rounded-2xl px-5 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-lumen focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian focus-visible:outline-none"
                >
                  <Phone className="h-4 w-4" /> Позвонить
                </a>
                <a
                  href={clinic.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="slot inline-flex h-12 items-center gap-2 rounded-2xl px-5 text-sm font-semibold text-lumen transition-colors hover:[--module-bg:var(--graphite)] focus-visible:ring-2 focus-visible:ring-lumen focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian focus-visible:outline-none"
                >
                  <Send className="h-4 w-4" /> Telegram
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
