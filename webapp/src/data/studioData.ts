export type TabId = 'builder' | 'catalog' | 'portfolio';

export type ProjectTypeId =
  | 'tg-bot'
  | 'tg-miniapp'
  | 'discord-bot'
  | 'script'
  | 'windows-app';

export interface ProjectType {
  id: ProjectTypeId;
  title: string;
  shortLabel: string;
  description: string;
  basePrice: number;
  baseDays: number;
  icon: 'bot' | 'app' | 'discord' | 'terminal' | 'monitor';
  kworkUrl: string;
}

export interface ProjectModule {
  id: string;
  title: string;
  description: string;
  price: number;
  days: number;
  icon: 'inbox' | 'bag' | 'card' | 'sparkles' | 'shield' | 'server';
}

export type UrgencyId = 'standard' | 'fast' | 'priority';

export interface UrgencyOption {
  id: UrgencyId;
  title: string;
  subtitle: string;
  priceMultiplier: number;
  daysMultiplier: number;
}

export type CatalogCategory = 'Все' | 'Боты' | 'Mini Apps' | 'Автоматизация' | 'Сервер';

export interface CatalogItem {
  id: string;
  title: string;
  category: Exclude<CatalogCategory, 'Все'>;
  badge: string;
  description: string;
  price: number;
  deliveryDays: number;
  artwork: 'miniapp-shop' | 'lead-bot' | 'ai-bot' | 'booking-app' | 'data-script' | 'vps-server';
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  image: string;
  demoUrl?: string;
}

export const STUDIO_LINKS = {
  kwork: 'https://kwork.ru/user/yabl1ch',
  portfolioSite: 'https://yabl1ch.github.io/studio/',
  telegramChannel: 'https://t.me/yabl1ch_works',
  telegramDirectHandle: 'Yabl1ch',
} as const;

export const PROJECT_TYPES: ProjectType[] = [
  {
    id: 'tg-bot',
    title: 'Telegram-бот',
    shortLabel: 'TG-бот',
    description: 'Заявки, меню, уведомления и логика под задачи бизнеса',
    basePrice: 1500,
    baseDays: 3,
    icon: 'bot',
    kworkUrl:
      'https://kwork.ru/script-programming/55769899/sdelayu-telegram-bota-pod-klyuch-dlya-zayavok-prodazh-i-zadach',
  },
  {
    id: 'tg-miniapp',
    title: 'Telegram Mini App',
    shortLabel: 'Mini App',
    description: 'Полноценное веб-приложение с анимациями прямо в чате',
    basePrice: 2500,
    baseDays: 4,
    icon: 'app',
    kworkUrl:
      'https://kwork.ru/script-programming/55770275/sdelayu-telegram-mini-app-pod-klyuch-katalog-zapis-bot',
  },
  {
    id: 'discord-bot',
    title: 'Discord-бот',
    shortLabel: 'Discord',
    description: 'Модерация, автороли, тикеты, логи и кастомные команды',
    basePrice: 1000,
    baseDays: 2,
    icon: 'discord',
    kworkUrl:
      'https://kwork.ru/script-programming/55769960/sdelayu-discord-bota-dlya-servera-moderatsiya-roli-tikety',
  },
  {
    id: 'script',
    title: 'Скрипт автоматизации',
    shortLabel: 'Скрипт',
    description: 'Сбор данных, таблицы, файлы и связка разных сервисов',
    basePrice: 1000,
    baseDays: 2,
    icon: 'terminal',
    kworkUrl:
      'https://kwork.ru/script-programming/55770038/napishu-skript-avtomatizatsii-dlya-rutinnykh-zadach-i-dannykh',
  },
  {
    id: 'windows-app',
    title: 'Программа Windows',
    shortLabel: 'Windows',
    description: 'Аккуратная настольная утилита с понятным окном',
    basePrice: 1500,
    baseDays: 3,
    icon: 'monitor',
    kworkUrl:
      'https://kwork.ru/software/55770426/sdelayu-programmu-ili-utilitu-dlya-windows-pod-vashi-zadachi',
  },
];

export const PROJECT_MODULES: ProjectModule[] = [
  {
    id: 'leads',
    title: 'Приём заявок',
    description: 'Пошаговая анкета и мгновенная пересылка клиенту или менеджеру',
    price: 500,
    days: 0.5,
    icon: 'inbox',
  },
  {
    id: 'catalog',
    title: 'Каталог и корзина',
    description: 'Категории, карточки услуг или товаров и подсчёт суммы заказа',
    price: 1200,
    days: 1,
    icon: 'bag',
  },
  {
    id: 'payments',
    title: 'Оплата',
    description: 'Подключение онлайн-оплаты, Telegram Stars или проверки чеков',
    price: 1000,
    days: 1,
    icon: 'card',
  },
  {
    id: 'ai',
    title: 'Нейросеть',
    description: 'Умный консультант, ответы по прайсам и обработка запросов',
    price: 1500,
    days: 1,
    icon: 'sparkles',
  },
  {
    id: 'admin',
    title: 'Админ-панель',
    description: 'Редактирование контента, рассылки и просмотр статистики',
    price: 1000,
    days: 1,
    icon: 'shield',
  },
  {
    id: 'hosting',
    title: 'Запуск на сервере 24/7',
    description: 'Деплой на VPS, автоперезапуск при сбоях и чистые логи',
    price: 500,
    days: 0.5,
    icon: 'server',
  },
];

export const URGENCY_OPTIONS: UrgencyOption[] = [
  {
    id: 'standard',
    title: 'Стандарт',
    subtitle: 'Базовая цена',
    priceMultiplier: 1,
    daysMultiplier: 1,
  },
  {
    id: 'fast',
    title: 'Быстро',
    subtitle: 'Быстрее на 30%',
    priceMultiplier: 1.25,
    daysMultiplier: 0.7,
  },
  {
    id: 'priority',
    title: 'Срочно',
    subtitle: 'В приоритете',
    priceMultiplier: 1.5,
    daysMultiplier: 0.5,
  },
];

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  'Все',
  'Mini Apps',
  'Боты',
  'Автоматизация',
  'Сервер',
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'miniapp-shop',
    title: 'Витрина Mini App с корзиной',
    category: 'Mini Apps',
    badge: 'Популярное',
    description: 'Интерактивный каталог товаров внутри Telegram с фильтрами и отправкой заказа в бот.',
    price: 3500,
    deliveryDays: 4,
    artwork: 'miniapp-shop',
  },
  {
    id: 'tg-leadbot',
    title: 'Бот для приёма заявок',
    category: 'Боты',
    badge: 'Хит',
    description: 'Собирает контакты и ответы по шагам, сразу шлёт структурированную заявку в ваш чат.',
    price: 1500,
    deliveryDays: 3,
    artwork: 'lead-bot',
  },
  {
    id: 'ai-consultant',
    title: 'ИИ-консультант в Telegram',
    category: 'Боты',
    badge: 'ИИ-модуль',
    description: 'Отвечает клиентам 24/7 по базе знаний и прайсу, аккуратно передаёт горячий лид менеджеру.',
    price: 2000,
    deliveryDays: 3,
    artwork: 'ai-bot',
  },
  {
    id: 'booking-miniapp',
    title: 'Mini App для онлайн-записи',
    category: 'Mini Apps',
    badge: 'Для услуг',
    description: 'Выбор мастера, даты и слота времени с автоматическим напоминанием перед визитом.',
    price: 2900,
    deliveryDays: 4,
    artwork: 'booking-app',
  },
  {
    id: 'data-script',
    title: 'Скрипт автоматизации рутины',
    category: 'Автоматизация',
    badge: 'Без ручной возни',
    description: 'Автоматически собирает данные, чистит таблицы и отправляет отчёт в Telegram или Excel.',
    price: 1000,
    deliveryDays: 2,
    artwork: 'data-script',
  },
  {
    id: 'vps-deploy',
    title: 'Запуск бота на сервере 24/7',
    category: 'Сервер',
    badge: '1 день',
    description: 'Установка на Linux VPS, настройка автоперезапуска systemd и проверка стабильной работы.',
    price: 500,
    deliveryDays: 1,
    artwork: 'vps-server',
  },
];

export const AVATAR_IMAGE = './images/avatar.webp';

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'demo-kryazh-workshop',
    title: 'Кряж — столярная мастерская',
    category: 'Многостраничный сайт',
    summary:
      '15-страничный сайт мебельной мастерской на чистом HTML, CSS и JS без конструкторов: прайс с артикулами, живой калькулятор стоимости стола по породам дерева и плавная адаптивная вёрстка.',
    highlights: ['15 страниц', 'Калькулятор цены', 'Чистый HTML/CSS/JS'],
    image: './images/demo-kryazh-workshop.webp',
    demoUrl: 'https://yabl1ch.github.io/demo-kryazh-workshop/',
  },
  {
    id: 'demo-valday-tehnika',
    title: 'Валдай Техника — каталог спецтехники',
    category: 'B2B-каталог и аренда',
    summary:
      '6-страничный B2B-каталог продажи и аренды мини-спецтехники на чистом HTML, CSS и JS: живые фильтры каталога, карточка модели с подбором навесного оборудования, корзина-смета и расчёт аренды.',
    highlights: ['6 страниц', 'Фильтры и смета', 'Калькулятор аренды'],
    image: './images/demo-valday-tehnika.webp',
    demoUrl: 'https://yabl1ch.github.io/demo-valday-tehnika/',
  },
  {
    id: 'demo-veresk-clinic',
    title: 'Вереск — стоматологическая клиника',
    category: 'Многостраничный сайт',
    summary:
      '6-страничный светлый редакционный сайт частной стоматологии: интерактивный прайс с поиском и сбором сметы визита, фильтр врачей, клинические разборы и калькулятор плана лечения.',
    highlights: ['6 страниц', 'Прайс и смета', 'Запись к врачам'],
    image: './images/demo-veresk-clinic.webp',
    demoUrl: 'https://yabl1ch.github.io/demo-veresk-clinic/',
  },
  {
    id: 'glyph-master',
    title: 'Glyph Master',
    category: 'Веб-инструмент',
    summary:
      'Локальный редактор шрифтов прямо в браузере без платных подписок. Рисование символов по сетке с калькой, живой предпросмотр слов и сборка сразу в TTF, OTF и WOFF2 одним ZIP-архивом.',
    highlights: ['RU + EN раскладки', 'TTF / OTF / WOFF2', 'Работает локально'],
    image: './images/glyph-master.webp',
  },
  {
    id: 'aura-studio',
    title: 'Aura Studio',
    category: 'Веб-приложение с ИИ',
    summary:
      'Инструмент быстрого подбора визуального стиля перед версткой. Описываете нужное настроение словами — система через нейросеть собирает палитру, шрифтовую пару и готовый дизайн-профиль.',
    highlights: ['Палитры и контраст', 'Подбор шрифтов', 'Экспорт промпта'],
    image: './images/aura-studio.webp',
  },
  {
    id: 'yabl1ch-voice',
    title: 'Yabl1chVoice',
    category: 'Программа для Windows',
    summary:
      'Лёгкий войс-ченджер для Windows в реальном времени без рекламы и лишней нагрузки. Модульный тёмный интерфейс, пресеты (Comms Radio, Deep Demon, GLaDOS Bot), шумодав и 10-полосный эквалайзер.',
    highlights: ['Задержка ~21 мс', '10-полосный EQ', 'Шумодав и пресеты'],
    image: './images/yabl1chvoice.webp',
  },
  {
    id: 'kora-roastery',
    title: 'KORA ROASTERY',
    category: 'Демо-лендинг',
    summary:
      'Витрина обжарочной спешелти-кофе с атмосферной подачей, карточками лотов, плавным скроллом и аккуратной адаптацией под телефон и десктоп.',
    highlights: ['Плавный скролл', 'Витрина лотов', 'Адаптив под мобильные'],
    image: './images/kora-roastery.webp',
    demoUrl: 'https://yabl1ch.github.io/demo-kora-roastery/',
  },
  {
    id: 'pulseflow',
    title: 'PulseFlow',
    category: 'Демо-лендинг',
    summary:
      'Интерактивный лендинг сервиса автоматизации и аналитики: модульная Bento-композиция, чёткая структура экранов и живые микровзаимодействия.',
    highlights: ['Bento-сетка', 'Живые переходы', 'Высокая читаемость'],
    image: './images/pulseflow.webp',
    demoUrl: 'https://yabl1ch.github.io/demo-pulseflow/',
  },
];

export function formatRubles(amount: number): string {
  return `${Math.round(amount).toLocaleString('ru-RU')} ₽`;
}

export function formatDays(days: number): string {
  const rounded = Math.max(1, Math.round(days));
  const mod10 = rounded % 10;
  const mod100 = rounded % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return `${rounded} день`;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${rounded} дня`;
  }
  return `${rounded} дней`;
}

export function formatDaysShort(days: number): string {
  const rounded = Math.max(1, Math.round(days));
  return `${rounded} дн.`;
}

export function buildCalculatorShareText(params: {
  projectType: string;
  modules: string[];
  urgency: string;
  totalPrice: number;
  days: number;
  note?: string;
}): string {
  const modulesLine =
    params.modules.length > 0 ? params.modules.join(', ') : 'Базовая комплектация';
  const lines = [
    'Привет, Максим! Сделал расчёт в Mini App:',
    `Проект: ${params.projectType}`,
    `Модули: ${modulesLine}`,
    `Темп: ${params.urgency}`,
    `Ориентир: ${formatRubles(params.totalPrice)}, срок около ${formatDays(params.days)}`,
  ];
  if (params.note) {
    lines.push(`Комментарий: ${params.note}`);
  }
  return lines.join('\n');
}

export function buildOrderShareText(params: {
  items: { title: string; qty: number; price: number }[];
  totalPrice: number;
  days: number;
}): string {
  const lines = [
    'Привет, Максим! Собрал заказ в каталоге Mini App:',
    ...params.items.map(
      (item) => `- ${item.title} x ${item.qty} (${formatRubles(item.price * item.qty)})`
    ),
    `Итого: ${formatRubles(params.totalPrice)}, срок около ${formatDays(params.days)}`,
  ];
  return lines.join('\n');
}
