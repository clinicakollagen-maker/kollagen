/** Clinic brand, contacts, legal details, specialists and the full price list. */

export const clinic = {
  name: "КОЛЛАГЕН",
  tagline: "Центр эстетической и врачебной косметологии в Хабаровске",
  city: "Хабаровск",
  address: "г. Хабаровск, ул. Рабочий городок, 6, корп. 1, оф. 19",
  hours: "Ежедневно с 09:00 до 21:00 без выходных",
  phone: "+7 (909) 802-38-38",
  phoneHref: "tel:+79098023838",
  whatsapp: "https://wa.me/79098023838",
  maxLink: "https://max.ru/u/f9LHodD0cOL4z84RC8wTwi7PEM3c-tef-gurxUAI4nB9yUhfggTlVEr7cho",
  email: "kollagen.09@gmail.com",
  emailHref: "mailto:kollagen.09@gmail.com",
  startHour: 9,
  endHour: 21,
  legal: {
    companyName: "ООО МЦ «Здравница ДВ»",
    inn: "2721176974",
    kpp: "272101001",
    ogrn: "1102721004374",
    license: "Л041-01189-27/00522895",
  },
} as const;

/** Single legal line for footers, the privacy page and page metadata. */
export const legalLine = `${clinic.legal.companyName} | ИНН: ${clinic.legal.inn} | КПП: ${clinic.legal.kpp} | ОГРН: ${clinic.legal.ogrn} | Медицинская лицензия № ${clinic.legal.license}`;

export type Specialist = {
  id: string;
  name: string;
  role: string;
  experience: string;
  photo: string;
  whatsapp: string;
  workingDays: number[];
  startHour: number;
  endHour: number;
};

export const specialists: Specialist[] = [
  {
    id: "davydenko",
    name: "Давыденко Юлия Витальевна",
    role: "Врач-косметолог",
    experience: "Стаж работы 12 лет",
    photo: "/images/davydenko.jpg",
    whatsapp: "79098023838",
    workingDays: [0, 1, 2, 3, 4, 5, 6],
    startHour: 9,
    endHour: 21,
  },
  {
    id: "svyatova",
    name: "Святова Ксения Владиславовна",
    role: "Врач-косметолог",
    experience: "Стаж работы 16 лет",
    photo: "/images/svyatova.jpg",
    whatsapp: "79098023838",
    workingDays: [0, 1, 2, 3, 4, 5, 6],
    startHour: 9,
    endHour: 21,
  },
];

export type Procedure = {
  name: string;
  description: string;
  /** Minutes. */
  duration: number;
  price: number;
  from?: boolean;
};

export type ServiceCategory = {
  id: string;
  title: string;
  tags: string[];
  items: Procedure[];
};

/** The consultation pinned at the top of the booking flow. */
export const consultationName = "Консультация врача-косметолога";

export const serviceCategories: ServiceCategory[] = [
  {
    id: "clean-skin",
    title: "Чистая кожа",
    tags: ["чистка", "лицо", "поры", "уход", "спина", "консультация", "кожа", "акне", "сияние"],
    items: [
      { name: consultationName, description: "Осмотр кожи, диагностика состояния и составление индивидуального плана процедур.", duration: 30, price: 2000 },
      { name: "Сияние (базовая чистка для нормальной кожи)", description: "Демакияж, очищение пор, маска, завершающий крем.", duration: 90, price: 4500 },
      { name: "Сияние + ФДТ", description: "Базовая чистка для нормальной кожи с фотодинамической терапией.", duration: 90, price: 5000 },
      { name: "Глубокое дыхание (для жирной кожи)", description: "Демакияж, глубокое очищение пор, маска, крем, пилинг, УЗ-чистка.", duration: 90, price: 5000 },
      { name: "Глубокое дыхание + ФДТ", description: "Комплексная чистка для жирной кожи с УЗ и фотодинамической терапией.", duration: 90, price: 6500 },
      { name: "Обновление (для всех типов кожи)", description: "Демакияж, пилинг, очищение пор, маска, крем, плазмолифтинг (1 пробирка).", duration: 90, price: 6500 },
      { name: "Детокс-чистка (для всех типов кожи)", description: "Демакияж, пилинг, очищение пор, маска, крем, плазмолифтинг (1 пробирка) + ФДТ.", duration: 90, price: 10000 },
      { name: "Комбинированная чистка кожи спины", description: "Глубокое очищение кожи спины от воспалений и комедонов.", duration: 90, price: 7500 },
      { name: "Дополнительная зона к чистке", description: "Расширение зоны обработки при проведении основной чистки.", duration: 30, price: 1500 },
    ],
  },
  {
    id: "peelings",
    title: "Пилинги",
    tags: ["пилинг", "кислоты", "обновление", "лицо", "пятна", "постакне", "миндальный", "молочный", "желтый", "prx"],
    items: [
      { name: "Миндальный пилинг (на основе миндальной кислоты)", description: "Деликатное поверхностное обновление и выравнивание тона кожи.", duration: 60, price: 3500 },
      { name: "Молочный пилинг (на основе молочной кислоты)", description: "Мягкое увлажнение, осветление и освежение тусклой кожи.", duration: 60, price: 3500 },
      { name: "Пилинг AbHydroLactic", description: "Гидро-молочный пилинг для сияния и мягкого обновления.", duration: 60, price: 3500 },
      { name: "Пилинг Джесснера", description: "Комбинированный пилинг для коррекции неровностей и пигментации.", duration: 60, price: 3500 },
      { name: "Жёлтый пилинг", description: "Ретиноевый пилинг для выраженного омоложения и обновления кожи.", duration: 60, price: 5500 },
      { name: "Пилинг BIOREPEEL с трихлоруксусной кислотой 25%", description: "Двухфазный биоревитализирующий пилинг без длительной реабилитации.", duration: 60, price: 7500 },
      { name: "Пилинг BIOREPEEL с трихлоруксусной кислотой 40%", description: "Усиленный двухфазный пилинг для плотной кожи и коррекции рубцов/постакне.", duration: 60, price: 8000 },
    ],
  },
  {
    id: "no-needle-hydration",
    title: "Увлажнение без уколов",
    tags: ["увлажнение", "без уколов", "сияние", "лицо", "prx", "biorefeel", "pq age"],
    items: [
      { name: "Skin Recovery", description: "Безинъекционное восстановление и глубокое увлажнение кожи.", duration: 30, price: 3000 },
      { name: "MCA 35", description: "Биоревитализация без инъекций для тонуса и свежести.", duration: 30, price: 3500 },
      { name: "BioReFeel", description: "Мгновенное увлажнение и лифтинг-эффект без проколов.", duration: 30, price: 5000 },
      { name: "PRX-T33", description: "Знаменитый безинъекционный ревитализант для упругости и сияния кожи.", duration: 30, price: 5500 },
      { name: "PQ Age", description: "Атравматичный лифтинг и глубокое питание дермы.", duration: 30, price: 5500 },
    ],
  },
  {
    id: "plasmotherapy",
    title: "Плазмотерапия",
    tags: ["плазма", "плазмотерапия", "плазмолифтинг", "кровь", "омоложение", "волосы", "пробирка"],
    items: [
      { name: "Плазмотерапия (1 пробирка)", description: "Инъекции собственной обогащённой плазмы для регенерации кожи или волос.", duration: 60, price: 4000 },
      { name: "Плазмотерапия (2 пробирки)", description: "Комплексная обработка лица и шеи / кожи головы.", duration: 60, price: 5500 },
      { name: "Плазмотерапия (3 пробирки)", description: "Расширенный курс для лица, шеи и зоны декольте.", duration: 60, price: 7000 },
      { name: "Плазмотерапия (4 пробирки)", description: "Максимальный объём для комплексного омоложения нескольких зон.", duration: 60, price: 8000 },
    ],
  },
  {
    id: "exosomes",
    title: "Клеточная терапия (Экзосомы)",
    tags: ["экзосомы", "клеточная терапия", "дермапен", "омоложение", "восстановление"],
    items: [
      { name: "Ersaless InfoSys I (вводится дермапеном)", description: "Глубокое клеточное восстановление и запуск регенерации кожи с помощью экзосом.", duration: 60, price: 20000 },
    ],
  },
  {
    id: "lipolytics",
    title: "Липолитики",
    tags: ["липолитики", "похудение", "второй подбородок", "живот", "жир", "тело", "коррекция фигуры", "акваликс"],
    items: [
      { name: "Celluform (Целлюформ), 5 мл", description: "Локальное уменьшение жировых отложений (подбородок, небольшие зоны).", duration: 30, price: 5000 },
      { name: "Celluform (Целлюформ), 10 мл", description: "Коррекция объёмов в области живота, боков или бёдер.", duration: 30, price: 10000 },
      { name: "Aqualyx (Акваликс), 8 мл", description: "Интралипотерапия для прицельного разрушения жировых клеток.", duration: 30, price: 10200 },
      { name: "MesoSculpt C 71", description: "Премиальный липомодификатор для чёткого овала лица и зоны подбородка.", duration: 30, price: 18000 },
    ],
  },
  {
    id: "hair-mesotherapy",
    title: "Мезотерапия для роста волос",
    tags: ["волосы", "выпадение волос", "рост волос", "мезотерапия", "голова", "трихология"],
    items: [
      { name: "Eldermafill Hair Forest", description: "Витаминно-пептидный коктейль для укрепления фолликулов и роста волос.", duration: 30, price: 5000 },
      { name: "V.E.C. Tricholax", description: "Стимуляция спящих волосяных луковиц и улучшение микроциркуляции кожи головы.", duration: 30, price: 5000 },
    ],
  },
  {
    id: "biorevitalization",
    title: "Биоревитализация",
    tags: ["биоревитализация", "увлажнение", "уколы", "гиалуроновая кислота", "глаза", "лицо", "профайло", "profhilo", "novacutan", "belotero", "revi"],
    items: [
      { name: "Belarti Hydrate, 1 мл", description: "Глубокое увлажнение гиалуроновой кислотой.", duration: 60, price: 13000 },
      { name: "Belarti Lift, 1 мл", description: "Биоревитализация с выраженным лифтинг-эффектом.", duration: 60, price: 13000 },
      { name: "Belotero Hydro, 1 мл", description: "Восстановление гидробаланса и эластичности кожи.", duration: 60, price: 17000 },
      { name: "Novacutan Sbio, 2 мл", description: "Экзопротектор для защиты от старения и глубокого увлажнения.", duration: 60, price: 18500 },
      { name: "Novacutan Ybio, 2 мл", description: "Биоревитализант для молодой кожи, стирающий следы усталости.", duration: 60, price: 18000 },
      { name: "MESOEYE C71, 1 мл (вокруг глаз)", description: "Специализированный препарат от отёков, тёмных кругов и морщин вокруг глаз.", duration: 60, price: 19000 },
      { name: "Belarti Vita, 2 мл", description: "Интенсивное питание и восстановление тонуса кожи.", duration: 60, price: 19000 },
      { name: "Belarti Vita Plus, 2 мл", description: "Усиленный комплекс для возрастной и обезвоженной кожи.", duration: 60, price: 19500 },
      { name: "Meso-Wharton P199, 1.5 мл", description: "Пептидный биорепарант для интенсивного клеточного омоложения.", duration: 60, price: 19500 },
      { name: "Meso-Xanthin F199, 1.5 мл", description: "Восстановление кожи после стресса, солнца и при первых признаках старения.", duration: 60, price: 19500 },
      { name: "V.E.C. Multipeptide complex", description: "Мультипептидный комплекс для поддержания упругости кожи.", duration: 60, price: 5500 },
      { name: "NCTF 135 ha, 1 мл", description: "Витаминный мезококтейль с гиалуроновой кислотой для сияния кожи.", duration: 60, price: 6500 },
      { name: "NCTF 135 ha, 3 мл", description: "Полный объём для комплексной обработки лица, шеи и декольте.", duration: 60, price: 14500 },
      { name: "Belarti Nucleo 20", description: "Препарат на основе полинуклеотидов для плотной и упругой кожи.", duration: 60, price: 19000 },
      { name: "Belarti Nucleo 7.5", description: "Деликатный полинуклеотидный биорепарант для тонкой и чувствительной кожи.", duration: 60, price: 19000 },
      { name: "Viscoderm Skinko E, 1 мл", description: "Антиоксидантный комплекс для защиты и сияния кожи.", duration: 60, price: 5000 },
      { name: "Viscoderm Skinko E, 3 мл", description: "Курсовой объём для лица, шеи и декольте.", duration: 60, price: 13500 },
      { name: "Viscoderm 1.6%", description: "Классическая биоревитализация для коррекции умеренных возрастных изменений.", duration: 60, price: 16500 },
      { name: "Viscoderm Hydrobooster", description: "Растяжимый биоревитализант для разглаживания поверхностных морщин.", duration: 60, price: 22000 },
      { name: "Nucleospire DNA-RNA 2%, 1 мл", description: "Восстановление ДНК клеток и повышение плотности кожи.", duration: 60, price: 5000 },
      { name: "Nucleospire Revitalizing Complex A, 1 мл", description: "Ревитализирующий комплекс с нуклеотидами.", duration: 60, price: 5500 },
      { name: "REVI STYLE, 1 мл", description: "Биоревитализант с трегалозой для увлажнения и сужения пор.", duration: 60, price: 12500 },
      { name: "Nucleospire DNA-RNA 2%, 2 мл", description: "Расширенный объём нуклеотидной терапии.", duration: 60, price: 14000 },
      { name: "REVI EYE, 1 мл (для глаз)", description: "Устранение тёмных кругов, сухости и мелких морщин периорбитальной зоны.", duration: 60, price: 15000 },
      { name: "REVI SILK, 1 мл", description: "Длительное увлажнение и здоровое сияние кожи.", duration: 60, price: 15500 },
      { name: "REVI STRONG, 1 мл", description: "Мощный лифтинг, борьба с пигментацией и куперозом.", duration: 60, price: 18000 },
      { name: "Teosyal REDENSITY 1, 1 мл", description: "Швейцарский редермализант для светоотражающего эффекта и плотности кожи.", duration: 60, price: 18000 },
      { name: "Novacutan BioPRO, 2 мл", description: "Биомодулятор нового поколения для глубокой реструктуризации кожи.", duration: 60, price: 18000 },
      { name: "Novacutan Bright, 2 мл", description: "Осветление пигментных пятен и выравнивание тона лица.", duration: 60, price: 19000 },
      { name: "Novacutan Eye, 2 мл", description: "Комплексное омоложение области вокруг глаз.", duration: 60, price: 20000 },
      { name: "PROFHILO (Профайло), 2 мл", description: "Биоремоделирование по 5 биоэстетическим точкам для мгновенного лифтинга.", duration: 60, price: 21500 },
      { name: "REVI STRONG, 2 мл", description: "Максимальный объём REVI STRONG для лица и шеи.", duration: 60, price: 22000 },
      { name: "Novacutan Master, 2 мл", description: "Интенсивное восстановление и лифтинг возрастной кожи.", duration: 60, price: 23000 },
      { name: "Novacutan Prima, 2 мл", description: "Премиальный биоревитализант для глубокого омоложения.", duration: 60, price: 23000 },
    ],
  },
  {
    id: "lips",
    title: "Сочные губы и восстановление свежести губ",
    tags: ["губы", "губки", "увеличение губ", "филлер", "контурная пластика", "увлажнение губ", "belotero", "stylage", "novacutan"],
    items: [
      { name: "Sardenya DEEP (Корея)", description: "Контурная пластика губ плотным филлером для чёткой формы и объёма.", duration: 60, price: 14000 },
      { name: "Belotero Lips Contour (Белотеро Липс Контур)", description: "Деликатное подчёркивание контура губ без лишнего объёма.", duration: 60, price: 17000 },
      { name: "Belotero Lips Shape (Белотеро Липс Шейп)", description: "Создание естественного, мягкого и чувственного объёма губ.", duration: 60, price: 19000 },
      { name: "Novacutan FBio medium", description: "Пластичный филлер для гармоничного увеличения и увлажнения губ.", duration: 60, price: 19000 },
      { name: "Aliaxin GP (Алиаксин)", description: "Итальянский филлер для естественной формы и мягкости губ.", duration: 60, price: 23000 },
      { name: "Aliaxin LV (Алиаксин)", description: "Специализированный филлер для выразительного объёма губ.", duration: 60, price: 23000 },
      { name: "Stylage S (Стилаж S)", description: "Французский филлер с антиоксидантами для нежной коррекции губ.", duration: 60, price: 23000 },
      { name: "Stylage M (Стилаж M)", description: "Французский филлер для стойкого и красивого объёма губ.", duration: 60, price: 25000 },
      { name: "Belotero Intense (Белотеро Интенс)", description: "Выраженный объём и чёткий контур с максимальной пластичностью.", duration: 60, price: 22000 },
      { name: "ART FILLER Lips (Арт Филлер Липс)", description: "Премиальный пластичный филлер для идеальной текстуры и объёма губ.", duration: 60, price: 28000 },
      { name: "Восстановление свежести губ: Belotero Revive", description: "Глубокое увлажнение, разглаживание кисетных морщин и возвращение сочности без увеличения.", duration: 60, price: 18500 },
      { name: "Восстановление свежести губ: Belotero Soft", description: "Мягкое увлажнение и устранение сухости губ.", duration: 60, price: 20000 },
      { name: "Восстановление свежести губ: Aliaxin SR", description: "Биоревитализация и возвращение природного цвета и гладкости губ.", duration: 60, price: 20000 },
      { name: "Восстановление свежести губ: Novacutan FBio light", description: "Лёгкое увлажнение и разглаживание текстуры губ.", duration: 60, price: 19000 },
      { name: "Восстановление свежести губ: Aliaxin FL", description: "Деликатное наполнение и увлажнение нежной кожи губ.", duration: 60, price: 20000 },
      { name: "Восстановление свежести губ: Belotero Balance", description: "Естественное разглаживание и увлажнение губ.", duration: 60, price: 21500 },
    ],
  },
  {
    id: "wrinkles-contours",
    title: "Заполнение морщин и объёмное моделирование лица",
    tags: ["морщины", "носогубки", "носогубные складки", "скулы", "подбородок", "углы джоли", "овал лица", "филлеры", "контурная пластика"],
    items: [
      { name: "Заполнение мелких морщин: Novacutan FBio light", description: "Бланширование и заполнение поверхностных морщин.", duration: 60, price: 19000 },
      { name: "Заполнение мелких морщин: Aliaxin SR", description: "Мягкое разглаживание мимических заломов.", duration: 60, price: 20000 },
      { name: "Заполнение мелких морщин: Aliaxin FL", description: "Коррекция тонких морщин на лице и шее.", duration: 60, price: 20000 },
      { name: "Заполнение мелких морщин: Belotero Balance", description: "Техника бланширования для идеального выравнивания заломов.", duration: 60, price: 21500 },
      { name: "Заполнение мелких морщин: Belotero Soft", description: "Деликатное заполнение самых тонких морщин (гусиные лапки, кисет).", duration: 60, price: 20000 },
      { name: "Носогубные складки: Novacutan FBio medium", description: "Естественное заполнение носогубных складок.", duration: 60, price: 19000 },
      { name: "Носогубные складки: Belotero Lips Shape", description: "Мягкая коррекция носогубной зоны.", duration: 60, price: 19000 },
      { name: "Носогубные складки: Aliaxin GP", description: "Надёжное заполнение заломов средней глубины.", duration: 60, price: 23000 },
      { name: "Носогубные складки: Belotero Balance", description: "Гармоничное разглаживание носогубных складок.", duration: 60, price: 21500 },
      { name: "Носогубные складки: Belotero Intense", description: "Коррекция глубоких носогубных складок.", duration: 60, price: 22000 },
      { name: "Носогубные складки: ART FILLER Universal", description: "Универсальный премиальный филлер для гладкого рельефа.", duration: 60, price: 25000 },
      { name: "Объёмное моделирование: Novacutan FBio volume", description: "Восполнение утраченного объёма скул, подбородка или углов нижней челюсти.", duration: 60, price: 18500 },
      { name: "Объёмное моделирование: Aliaxin EV", description: "Чёткий контур лица, скул и подбородка.", duration: 60, price: 22000 },
      { name: "Объёмное моделирование: Aliaxin SV", description: "Волюметрическая коррекция средней трети лица.", duration: 60, price: 22000 },
      { name: "Объёмное моделирование: Belotero Volume", description: "Стойкий лифтинг и восполнение объёма тканей.", duration: 60, price: 25000 },
      { name: "Объёмное моделирование: ART FILLER Volume", description: "Премиальный волюмайзер для скульптурирования лица.", duration: 60, price: 28000 },
    ],
  },
  {
    id: "botox",
    title: "Ботулинотерапия и лечение гипергидроза",
    tags: ["ботокс", "ботулинотерапия", "лоб", "межбровка", "мимические морщины", "диспорт", "ксеомин", "миотокс", "релатокс", "гипергидроз", "потливость", "подмышки"],
    items: [
      { name: "Диспорт, 1 ед.", description: "Разглаживание мимических морщин лба, межбровья и вокруг глаз (цена за 1 единицу).", duration: 30, price: 170 },
      { name: "Ксеомин, 1 ед.", description: "Высокоочищенный ботулотоксин с сохранением живой мимики (цена за 1 единицу).", duration: 30, price: 390 },
      { name: "Миотокс, 1 ед.", description: "Мягкая коррекция мимических морщин (цена за 1 единицу).", duration: 30, price: 360 },
      { name: "Новакутан-БТА, 1 ед.", description: "Современный ботулотоксин для естественного расслабления мышц (цена за 1 единицу).", duration: 30, price: 360 },
      { name: "Релатокс, 1 ед.", description: "Стойкий эффект разглаживания глубоких мимических морщин (цена за 1 единицу).", duration: 30, price: 400 },
      { name: "Ксеомин, 100 ед. (флакон / Full Face)", description: "Комплексная ботулинотерапия лица и шеи.", duration: 30, price: 32000 },
      { name: "Лечение гипергидроза (1 степень)", description: "Устранение повышенной потливости (подмышки, ладони, стопы) на 6–8 месяцев.", duration: 30, price: 25000 },
      { name: "Лечение гипергидроза (2 степень)", description: "Терапия выраженного гипергидроза.", duration: 30, price: 38000 },
      { name: "Лечение гипергидроза (3 степень)", description: "Максимальная дозировка при интенсивной потливости.", duration: 30, price: 45000 },
    ],
  },
  {
    id: "hardware",
    title: "Аппаратные методики и удаление новообразований",
    tags: ["аппарат", "купероз", "сосуды", "пигментация", "акне", "рф лифтинг", "rf", "scarlet", "игольчатый рф", "папилломы", "родинки", "удаление", "электрокоагулятор"],
    items: [
      { name: "Купероз и пигментация (KN Spectrum): Пигментные пятна по отдельности", description: "Точечное фотоудаление пигментации и сосудистых звёздочек.", duration: 60, price: 3000 },
      { name: "Купероз и пигментация (KN Spectrum): Нос", description: "Удаление сосудистой сетки на крыльях носа.", duration: 60, price: 5500 },
      { name: "Купероз и пигментация (KN Spectrum): Лоб", description: "Фототерапия пигментации и сосудов в области лба.", duration: 60, price: 7000 },
      { name: "Купероз и пигментация (KN Spectrum): Подбородок", description: "Фотоудаление сосудов и пигмента в зоне подбородка.", duration: 60, price: 7000 },
      { name: "Купероз и пигментация (KN Spectrum): Шея", description: "Выравнивание тона и удаление сосудов на шее.", duration: 60, price: 9000 },
      { name: "Купероз и пигментация (KN Spectrum): Щёки", description: "Устранение купероза и покраснений на щеках.", duration: 60, price: 9500 },
      { name: "Купероз и пигментация (KN Spectrum): Кисти рук", description: "Осветление возрастной пигментации кистей рук.", duration: 60, price: 10000 },
      { name: "Купероз и пигментация (KN Spectrum): Декольте", description: "Фотоомоложение и удаление пигментации зоны декольте.", duration: 60, price: 13000 },
      { name: "Купероз и пигментация (KN Spectrum): Предплечья", description: "Удаление пигментных пятен на предплечьях.", duration: 60, price: 15000 },
      { name: "Купероз и пигментация (KN Spectrum): Лицо полностью", description: "Полная фотокоррекция сосудов и пигментации лица.", duration: 60, price: 17500 },
      { name: "Купероз и пигментация (KN Spectrum): Лицо + Шея", description: "Комплексная фототерапия лица и шеи.", duration: 60, price: 23000 },
      { name: "Купероз и пигментация (KN Spectrum): Лицо + Шея + Декольте", description: "Максимальный комплекс фотоомоложения и удаления пигментации.", duration: 60, price: 27000 },
      { name: "Лечение акне (KN Spectrum): 1 вспышка", description: "Точечное антибактериальное воздействие на воспалительный элемент.", duration: 60, price: 500 },
      { name: "Лечение акне (KN Spectrum): Нос", description: "Фототерапия воспалений в области носа.", duration: 60, price: 3000 },
      { name: "Лечение акне (KN Spectrum): Подбородок", description: "Лечение высыпаний на подбородке.", duration: 60, price: 3000 },
      { name: "Лечение акне (KN Spectrum): Периоральная область", description: "Фототерапия акне вокруг рта.", duration: 60, price: 3000 },
      { name: "Лечение акне (KN Spectrum): Субментальная область", description: "Обработка подчелюстной зоны.", duration: 60, price: 3500 },
      { name: "Лечение акне (KN Spectrum): Лоб", description: "Фотолечение акне в области лба.", duration: 60, price: 5000 },
      { name: "Лечение акне (KN Spectrum): Щёки", description: "Устранение воспалений и постакне на щеках.", duration: 60, price: 5000 },
      { name: "Лечение акне (KN Spectrum): Спина 1/2", description: "Фототерапия верхней или нижней половины спины.", duration: 60, price: 8000 },
      { name: "Лечение акне (KN Spectrum): Лицо полностью", description: "Комплексное фотолечение акне всего лица.", duration: 60, price: 7500 },
      { name: "Лечение акне (KN Spectrum): Декольте", description: "Устранение воспалений в зоне декольте.", duration: 60, price: 9500 },
      { name: "Лечение акне (KN Spectrum): Плечи", description: "Фототерапия высыпаний на плечах.", duration: 60, price: 10000 },
      { name: "Лечение акне (KN Spectrum): Ягодицы", description: "Коррекция воспалений в области ягодиц.", duration: 60, price: 10000 },
      { name: "Лечение акне (KN Spectrum): Спина полностью", description: "Полная фототерапия кожи спины.", duration: 60, price: 15000 },
      { name: "Лечение акне (KN Spectrum): Спина полностью + руки выше локтя", description: "Расширенный протокол лечения акне по телу.", duration: 60, price: 18500 },
      { name: "Микроигольчатый RF (Scarlet): Лицо полностью", description: "Мощный фракционный радиочастотный лифтинг и уплотнение кожи лица.", duration: 60, price: 30000 },
      { name: "Микроигольчатый RF (Scarlet): Лицо полностью + Экзосомы", description: "Сочетанный протокол RF-лифтинга с клеточной терапией экзосомами.", duration: 60, price: 46000 },
      { name: "Микроигольчатый RF (Scarlet): Лицо + Шея", description: "Комплексная подтяжка кожи лица и шеи.", duration: 60, price: 40000 },
      { name: "Микроигольчатый RF (Scarlet): Лицо + Шея + Декольте", description: "Максимальный лифтинг трёх ключевых зон.", duration: 60, price: 46000 },
      { name: "Микроигольчатый RF (Scarlet): Кисти рук", description: "Уплотнение и омоложение тонкой кожи кистей рук.", duration: 60, price: 17000 },
      { name: "Микроигольчатый RF (Scarlet): Глаза", description: "Безоперационная подтяжка век и разглаживание морщин вокруг глаз.", duration: 60, price: 19000 },
      { name: "Микроигольчатый RF (Scarlet): Декольте", description: "Лифтинг и разглаживание заломов в зоне декольте.", duration: 60, price: 20000 },
      { name: "Микроигольчатый RF (Scarlet): Шея", description: "Подтяжка кожи шеи и коррекция колец Венеры.", duration: 60, price: 22000 },
      { name: "Микроигольчатый RF (Scarlet): Живот (верхняя часть)", description: "Уплотнение кожи верхней части живота.", duration: 60, price: 22000 },
      { name: "Микроигольчатый RF (Scarlet): Живот (нижняя часть)", description: "Подтяжка кожи нижней части живота (после родов или похудения).", duration: 60, price: 24000 },
      { name: "Микроигольчатый RF (Scarlet): Живот полностью", description: "Полный RF-лифтинг кожи живота.", duration: 60, price: 35000 },
      { name: "Микроигольчатый RF (Scarlet): Ягодицы", description: "Повышение упругости и качества кожи ягодиц.", duration: 60, price: 35000 },
      { name: "Микроигольчатый RF (Scarlet): Бёдра (полностью)", description: "Лифтинг и выравнивание рельефа кожи бёдер.", duration: 60, price: 30000 },
      { name: "Микроигольчатый RF (Scarlet): Колени", description: "Уплотнение кожи над коленями.", duration: 60, price: 18500 },
      { name: "Удаление папиллом и гемангиом (1 шт.)", description: "Бережное удаление доброкачественного образования на электрокоагуляторе.", duration: 30, price: 500 },
      { name: "Удаление папиллом и гемангиом (2–6 шт.)", description: "Пакетное удаление от 2 до 6 элементов за один визит.", duration: 30, price: 1500 },
      { name: "Удаление папиллом и гемангиом (7–10 шт.)", description: "Пакетное удаление от 7 до 10 элементов.", duration: 30, price: 3000 },
      { name: "Удаление папиллом и гемангиом (11–20 шт.)", description: "Пакетное удаление от 11 до 20 элементов.", duration: 30, price: 5000 },
      { name: "Удаление родинки (невуса) на электрокоагуляторе", description: "Удаление доброкачественного невуса после осмотра врача.", duration: 30, price: 1500 },
      { name: "Удаление кератомы на электрокоагуляторе", description: "Аккуратное удаление кератомы без следов.", duration: 30, price: 1000 },
    ],
  },
];

export type ProcedureEntry = Procedure & {
  categoryId: string;
  categoryTitle: string;
  categoryTags: string[];
};

/** Every procedure flattened with its category and search tags. */
export const procedures: ProcedureEntry[] = serviceCategories.flatMap((category) =>
  category.items.map((item) => ({
    ...item,
    categoryId: category.id,
    categoryTitle: category.title,
    categoryTags: category.tags,
  })),
);

/** Finds a procedure by its exact name (first match wins). */
export function findProcedure(name: string): ProcedureEntry | undefined {
  return procedures.find((p) => p.name === name);
}

export const allProcedureNames: string[] = procedures.map((p) => p.name);

export function formatPrice(p: Procedure): string {
  const value = new Intl.NumberFormat("ru-RU").format(p.price).replace(/\u00a0/g, " ");
  return `${p.from ? "от " : ""}${value} ₽`;
}

export function formatDuration(p: Procedure): string {
  return `${p.duration} мин`;
}
