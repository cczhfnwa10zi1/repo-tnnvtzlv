export const site = {
  name: "WS Test",
  tagline: "Цифровые решения для роста вашего бизнеса",
  description:
    "WS Test — корпоративная веб-студия. Разрабатываем сайты, веб-приложения и интеграции, которые привлекают клиентов и приносят прибыль.",
  email: "hello@wstest.ru",
  phone: "+7 (900) 000-00-00",
  address: "Москва, ул. Примерная, 1",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};

export const nav = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О компании" },
  { href: "/services", label: "Услуги" },
  { href: "/portfolio", label: "Портфолио" },
  { href: "/contacts", label: "Контакты" },
];

export type Service = {
  title: string;
  description: string;
  icon: string;
};

export const services: Service[] = [
  {
    title: "Корпоративные сайты",
    description:
      "Сайты-визитки и многостраничные сайты с адаптивной вёрсткой, которые работают на любых устройствах.",
    icon: "🌐",
  },
  {
    title: "Веб-приложения",
    description:
      "Разработка SPA и сложных сервисов на современных технологиях с надёжным бэкендом.",
    icon: "⚙️",
  },
  {
    title: "Интеграции и автоматизация",
    description:
      "Подключаем формы, CRM, платёжные системы и Telegram-ботов для приёма заявок в реальном времени.",
    icon: "🔗",
  },
  {
    title: "SEO и аналитика",
    description:
      "Базовое SEO, Яндекс Метрика и Google Analytics для роста трафика и понимания аудитории.",
    icon: "📈",
  },
];

export type CaseStudy = {
  title: string;
  category: string;
  result: string;
};

export const cases: CaseStudy[] = [
  {
    title: "Сайт производственной компании",
    category: "Корпоративный сайт",
    result: "Рост заявок на 45% за 3 месяца после запуска.",
  },
  {
    title: "Личный кабинет для сервиса доставки",
    category: "Веб-приложение",
    result: "Автоматизирована обработка 500+ заказов в день.",
  },
  {
    title: "Лендинг с Telegram-уведомлениями",
    category: "Интеграция",
    result: "Заявки поступают менеджеру мгновенно, конверсия +30%.",
  },
];

export const advantages = [
  { title: "Опыт", text: "Более 8 лет в веб-разработке и десятки реализованных проектов." },
  { title: "Прозрачность", text: "Фиксируем сроки и стоимость на старте, без скрытых доплат." },
  { title: "Поддержка", text: "Сопровождаем проект после запуска и оперативно вносим правки." },
];
