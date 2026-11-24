/** Clinic contact details and price list (placeholder content). */

export const clinic = {
  name: "AESTHETICA CLINIC",
  address: "г. Москва, ул. Примерная, д. 10",
  metro: "м. Пушкинская, 5 минут пешком",
  hours: "Ежедневно с 10:00 до 21:00",
  phone: "+7 (495) 000-00-00",
  phoneHref: "tel:+74950000000",
  telegram: "https://t.me/aesthetica_clinic",
  whatsapp: "https://wa.me/74950000000",
  vk: "https://vk.com/aesthetica_clinic",
  legal:
    "ООО «Название клиники» | ИНН: 0000000000 | ОГРН: 0000000000000 | Медицинская лицензия № Л041-00000-00/00000000",
} as const;

export type Procedure = {
  name: string;
  description: string;
  duration: string;
  price: number;
  from?: boolean;
};

export type ServiceCategory = {
  id: string;
  title: string;
  items: Procedure[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "injections",
    title: "Инъекционная косметология",
    items: [
      { name: "Ботулинотерапия", description: "Коррекция мимических морщин лба, межбровья и зоны вокруг глаз", duration: "30 мин", price: 6500, from: true },
      { name: "Биоревитализация", description: "Глубокое увлажнение кожи препаратами гиалуроновой кислоты", duration: "45 мин", price: 14000 },
      { name: "Мезотерапия лица", description: "Индивидуальный коктейль витаминов и пептидов для сияния кожи", duration: "45 мин", price: 7500 },
      { name: "Плазмотерапия", description: "Обновление кожи собственной плазмой, обогащённой тромбоцитами", duration: "60 мин", price: 9000 },
      { name: "Липолитики", description: "Деликатная коррекция локальных жировых отложений", duration: "40 мин", price: 6000, from: true },
    ],
  },
  {
    id: "devices",
    title: "Аппаратные методики",
    items: [
      { name: "SMAS-лифтинг", description: "Ультразвуковой лифтинг глубоких слоёв кожи без разрезов", duration: "90 мин", price: 45000, from: true },
      { name: "Фотоомоложение IPL", description: "Выравнивание тона, устранение пигментации и сосудистой сетки", duration: "45 мин", price: 9500 },
      { name: "RF-лифтинг", description: "Радиочастотное подтягивание и уплотнение кожи лица", duration: "60 мин", price: 8000 },
      { name: "Микротоковая терапия", description: "Тонизация мышц лица и улучшение лимфодренажа", duration: "40 мин", price: 4500 },
      { name: "Лазерная шлифовка", description: "Обновление текстуры кожи и сокращение постакне", duration: "90 мин", price: 22000, from: true },
    ],
  },
  {
    id: "care",
    title: "Уход и чистки",
    items: [
      { name: "Комбинированная чистка", description: "Ультразвуковая и мануальная чистка с успокаивающей маской", duration: "90 мин", price: 6500 },
      { name: "Ультразвуковая чистка", description: "Бережное очищение пор без травмирования кожи", duration: "60 мин", price: 4500 },
      { name: "Химический пилинг", description: "Обновление кожи профессиональными кислотными составами", duration: "45 мин", price: 7000, from: true },
      { name: "Карбокситерапия", description: "Неинвазивное насыщение кожи кислородом для свежего цвета лица", duration: "45 мин", price: 5500 },
      { name: "Авторский уход", description: "Многоэтапный уход по типу и состоянию вашей кожи", duration: "75 мин", price: 9500 },
    ],
  },
  {
    id: "contour",
    title: "Контурная пластика",
    items: [
      { name: "Увеличение губ", description: "Естественный объём и чёткий контур, 1 мл препарата", duration: "60 мин", price: 18000 },
      { name: "Контурная пластика скул", description: "Восстановление объёма и выразительный рельеф лица", duration: "60 мин", price: 24000, from: true },
      { name: "Коррекция носогубных складок", description: "Сглаживание складок филлерами на основе гиалуроновой кислоты", duration: "45 мин", price: 18000 },
      { name: "Моделирование подбородка", description: "Гармонизация профиля и пропорций нижней трети лица", duration: "60 мин", price: 22000 },
      { name: "Нитевой лифтинг", description: "Подтяжка овала лица рассасывающимися нитями", duration: "90 мин", price: 35000, from: true },
    ],
  },
];

export const allProcedureNames: string[] = serviceCategories.flatMap((c) => c.items.map((i) => i.name));

export function formatPrice(p: Procedure): string {
  const value = new Intl.NumberFormat("ru-RU").format(p.price).replace(/\u00a0/g, " ");
  return `${p.from ? "от " : ""}${value} ₽`;
}
