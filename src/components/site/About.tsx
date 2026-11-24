import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const standards = [
  {
    fact: "Л041",
    level: 100,
    title: "Медицинская лицензия",
    text: "Клиника работает по бессрочной лицензии Департамента здравоохранения Москвы.",
  },
  {
    fact: "8+",
    level: 80,
    title: "Врачи с опытом от 8 лет",
    text: "Дерматологи и косметологи с профильным медицинским образованием и регулярным обучением.",
  },
  {
    fact: "0%",
    level: 100,
    title: "Оригинальные препараты",
    text: "Ноль подделок: только сертифицированные препараты от официальных дистрибьюторов.",
  },
  {
    fact: "100%",
    level: 100,
    title: "100% стерильность",
    text: "Одноразовые расходные материалы и автоклавная стерилизация инструментов.",
  },
];

export function About() {
  return (
    <section id="about">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          index="02"
          label="О клинике"
          title="Стандарты клиники"
          aside="Мы соединяем требования доказательной медицины с эстетикой естественного результата — без перегруженных лиц и лишних процедур."
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 100}
              className="module flex min-h-[380px] flex-col justify-between rounded-[32px] p-7 hover:[--module-bg:var(--graphite)] md:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="num text-sm text-steel">0{i + 1}</span>
                <span className="slot micro flex items-center gap-2 rounded-full px-3 py-1.5 text-steel">
                  <span className="led" /> OK
                </span>
              </div>
              <div>
                <p className="num text-[clamp(3.5rem,6vw,5.25rem)] font-medium leading-none">
                  {s.fact}
                </p>
                <div className="mt-6">
                  <div className="slot h-1.5 overflow-hidden rounded-full">
                    <div className="lumen h-full rounded-full" style={{ width: `${s.level}%` }} />
                  </div>
                  <div aria-hidden className="micro mt-2 flex justify-between text-steel">
                    <span>0</span>
                    <span>50</span>
                    <span>100</span>
                  </div>
                </div>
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
