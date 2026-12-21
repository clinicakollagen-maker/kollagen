import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, Search, Timer, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  formatDuration,
  formatPrice,
  procedures,
  serviceCategories,
  specialists,
  type ProcedureEntry,
} from "@/lib/clinic";
import { cn } from "@/lib/utils";

import { useBooking } from "./booking-context";
import { SectionHeading } from "./SectionHeading";

const PAGE_SIZE = 18;

/** Lowercase and unify ё/е so a plain query matches the price list. */
function normalize(value: string): string {
  return value.toLowerCase().replace(/ё/g, "е");
}

const pillClass =
  "shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors";

/** Live search, category pills and a details drawer over the whole price list. */
export function ServiceExplorer() {
  const { openBooking } = useBooking();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [activeName, setActiveName] = useState("");
  const [openName, setOpenName] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [doctorId, setDoctorId] = useState(specialists[0]?.id ?? "");

  useEffect(() => setLimit(PAGE_SIZE), [query, category]);

  const filtered = useMemo(() => {
    const tokens = normalize(query).trim().split(/\s+/).filter(Boolean);
    return procedures.filter((p) => {
      if (category !== "all" && p.categoryId !== category) return false;
      if (tokens.length === 0) return true;
      const haystack = normalize(
        [p.name, p.description, p.categoryTitle, ...p.categoryTags].join(" "),
      );
      return tokens.every((token) => haystack.includes(token));
    });
  }, [query, category]);

  const selected = filtered.find((p) => p.name === activeName) ?? filtered[0] ?? null;
  const visible = filtered.slice(0, limit);

  function activate(item: ProcedureEntry) {
    setActiveName(item.name);
    setOpenName((prev) => (prev === item.name ? "" : item.name));
  }

  function book(item: ProcedureEntry) {
    openBooking(item.name, undefined, doctorId);
  }

  return (
    <section id="explorer">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          label="Подбор услуг"
          title="Найдите свою процедуру"
          aside="Ищите по названию, зоне или задаче — «губы», «ботокс», «чистка», «морщины», «купероз», «волосы». Откройте карточку, чтобы увидеть описание, длительность и цену."
        />

        <div className="module mt-10 flex items-center gap-3 rounded-[22px] px-5">
          <Search className="h-4 w-4 shrink-0 text-steel" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Найти процедуру: губы, ботокс, чистка…"
            aria-label="Поиск по услугам"
            className="h-14 w-full min-w-0 bg-transparent text-sm text-lumen outline-none placeholder:text-steel [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Очистить поиск"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-steel transition-colors hover:bg-graphite hover:text-lumen"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
            className={cn(
              pillClass,
              category === "all"
                ? "border-foreground bg-foreground text-background"
                : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
            )}
          >
            Все
          </button>
          {serviceCategories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={category === c.id}
              onClick={() => setCategory(c.id)}
              className={cn(
                pillClass,
                category === c.id
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
              )}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-3 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="micro text-muted-foreground" aria-live="polite">
              Найдено: {filtered.length}
            </p>

            {filtered.length === 0 ? (
              <div className="module mt-3 rounded-[24px] p-8 text-center">
                <p className="text-sm font-semibold">Ничего не нашлось</p>
                <p className="mt-2 text-sm text-steel">
                  Попробуйте «губы», «ботокс», «чистка» или сбросьте фильтры.
                </p>
                <Button
                  variant="lumen"
                  className="mt-5"
                  onClick={() => {
                    setQuery("");
                    setCategory("all");
                  }}
                >
                  Сбросить поиск
                </Button>
              </div>
            ) : (
              <ul className="mt-3 space-y-2">
                {visible.map((item) => {
                  const isActive = selected?.name === item.name;
                  const isOpen = openName === item.name;
                  return (
                    <li key={`${item.categoryId}-${item.name}`}>
                      <div
                        className={cn(
                          "module overflow-hidden rounded-[24px]",
                          isActive && "lg:[--module-bg:var(--graphite)]",
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => activate(item)}
                          onMouseEnter={() => setActiveName(item.name)}
                          onFocus={() => setActiveName(item.name)}
                          aria-expanded={isOpen}
                          className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="micro block text-steel">{item.categoryTitle}</span>
                            <span className="mt-1 block text-sm font-semibold md:text-base">
                              {item.name}
                            </span>
                          </span>
                          <span className="hidden shrink-0 items-center gap-4 sm:flex">
                            <span className="micro num flex items-center gap-1 text-steel">
                              <Timer className="h-3.5 w-3.5" />
                              {formatDuration(item)}
                            </span>
                            <span className="num text-sm font-medium">{formatPrice(item)}</span>
                          </span>
                          <ArrowUpRight
                            className={cn(
                              "h-4 w-4 shrink-0 text-steel transition-transform duration-300",
                              isOpen && "rotate-90 lg:rotate-0",
                            )}
                          />
                        </button>

                        {/* Mobile drawer: expands under the tapped row. */}
                        <div
                          className={cn(
                            "grid transition-all duration-300 lg:hidden",
                            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <div className="overflow-hidden">
                            <div className="border-t border-hairline px-5 py-5">
                              <ProcedureDetails
                                item={item}
                                doctorId={doctorId}
                                onDoctor={setDoctorId}
                                onBook={book}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {filtered.length > limit ? (
              <Button
                variant="default"
                size="lg"
                className="mt-4 w-full"
                onClick={() => setLimit((v) => v + PAGE_SIZE)}
              >
                Показать ещё
              </Button>
            ) : null}
          </div>

          {/* Desktop drawer: a sticky inline panel beside the list. */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="module sticky top-24 rounded-[28px] p-6">
              {selected ? (
                <ProcedureDetails
                  item={selected}
                  doctorId={doctorId}
                  onDoctor={setDoctorId}
                  onBook={book}
                />
              ) : (
                <p className="text-sm text-steel">Выберите процедуру из списка слева.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcedureDetails({
  item,
  doctorId,
  onDoctor,
  onBook,
}: {
  item: ProcedureEntry;
  doctorId: string;
  onDoctor: (id: string) => void;
  onBook: (item: ProcedureEntry) => void;
}) {
  return (
    <div>
      <p className="micro text-steel">{item.categoryTitle}</p>
      <h3 className="display mt-2 text-2xl md:text-3xl">{item.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-steel">{item.description}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="slot micro flex items-center gap-1.5 rounded-full px-3 py-1.5 text-lumen">
          <Timer className="h-3.5 w-3.5" />
          {formatDuration(item)}
        </span>
        <span className="slot num rounded-full px-3 py-1.5 text-sm font-semibold">
          {formatPrice(item)}
        </span>
      </div>

      <p className="micro mt-6 text-steel">Врачи</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {specialists.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={doctorId === s.id}
            onClick={() => onDoctor(s.id)}
            className={cn(
              "flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-colors",
              doctorId === s.id ? "lumen" : "slot text-steel hover:text-lumen",
            )}
          >
            <span>{s.name.split(" ").slice(0, 2).join(" ")}</span>
            {doctorId === s.id ? <Check className="h-3.5 w-3.5 shrink-0" /> : null}
          </button>
        ))}
      </div>

      <Button variant="lumen" size="lg" className="mt-4 w-full" onClick={() => onBook(item)}>
        Записаться на процедуру
        <ArrowUpRight />
      </Button>
    </div>
  );
}
