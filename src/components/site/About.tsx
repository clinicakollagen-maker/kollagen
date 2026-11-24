import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const standards = [
  {
    fact: "Л041",
    title: "Медицинская лицензия",
    text: "Клиника работает по бессрочной лицензии Департамента здравоохранения Москвы.",
  },
  {
    fact: "8+",
    title: "Врачи с опытом от 8 лет",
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
    <section id="about" className="border-b border-foreground bg-muted">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          index="02"
          label="О клинике"
          title="Стандарты клиники"
          aside="Мы соединяем требования доказательной медицины с эстетикой естественного результата — без перегруженных лиц и лишних процедур."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 100}
              className="group -mt-px flex min-h-[340px] flex-col justify-between border border-foreground bg-background p-7 transition-colors duration-500 hover:bg-primary hover:text-primary-foreground sm:-ml-px md:p-8"
            >
              <span className="eyebrow opacity-60">0{i + 1}</span>
              <div>
                <p className="display text-[clamp(4rem,7vw,6.5rem)]">{s.fact}</p>
                <h3 className="mt-6 font-display text-xl font-medium uppercase tracking-wide">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed opacity-70">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
