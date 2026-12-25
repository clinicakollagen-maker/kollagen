import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const standards = [
  {
    fact: "Л041",
    title: "Медицинская лицензия",
    text: "Клиника работает по бессрочной лицензии Министерства здравоохранения Хабаровского края.",
  },
  {
    fact: "12+",
    title: "Врачи с опытом от 12 лет",
    text: "Дерматологи и косметологи с профильным медицинским образованием и регулярным обучением.",
  },
  {
    fact: "0%",
    title: "Оригинальные препараты",
    text: "Ноль подделок: только сертифицированные препараты от официальных дистрибьюторов.",
  },
  {
    fact: "100%",
    title: "100% стерильность",
    text: "Одноразовые расходные материалы и автоклавная стерилизация инструментов.",
  },
];

export function About() {
  return (
    <section id="about">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          label="О клинике"
          title="Стандарты клиники"
          aside="Мы соединяем требования доказательной медицины с эстетикой естественного результата — без перегруженных лиц и лишних процедур."
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 110}
              variant="bento"
              className="bento-item module flex min-h-[380px] flex-col justify-end rounded-[32px] p-7 hover:[--module-bg:var(--graphite)] md:p-8"
            >
              <div>
                <p className="num text-[clamp(3.5rem,6vw,5.25rem)] font-medium leading-none">
                  {s.fact}
                </p>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
