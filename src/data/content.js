// ============================================================
//  ЕДИНЫЙ ФАЙЛ КОНТЕНТА
//  Меняешь только здесь — сайт обновляется везде сам.
// ============================================================

// Картинки лежат в public/. Собираем путь с учётом base из vite.config.js,
// чтобы на GitHub Pages (адрес вида /portfolio/) картинки тоже открывались.
const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export const profile = {
  name: 'Твоё Имя',
  role: 'AI-дизайнер',
  tagline: 'Делаю визуал, который выглядит дорого — и собирается за часы, а не недели.',
  location: 'Москва · работаю удалённо',
  available: true, // true -> зелёная точка "открыт к проектам"
  email: 'hello@example.com',
  telegram: 'https://t.me/username',
  telegramHandle: '@username',
  behance: 'https://behance.net/username',
  instagram: 'https://instagram.com/username',
  github: 'https://github.com/username',
}

export const stats = [
  { value: '3+', label: 'года в дизайне' },
  { value: '120+', label: 'сгенерированных проектов' },
  { value: '18', label: 'клиентов в работе' },
  { value: '6', label: 'направлений' },
]

export const about = {
  // Разбей на абзацы — массив строк
  paragraphs: [
    'Я AI-дизайнер: соединяю нейросети с классической школой дизайна. Генерирую концепты в Midjourney и Stable Diffusion, довожу до ума в Photoshop и Figma, собираю брендинг, постеры, обложки и интерфейсы.',
    'Работаю не «на кнопку». Сначала разбираюсь в задаче и аудитории, потом строю визуальную систему: референсы, палитра, типографика, стиль генерации. Нейросеть — это инструмент, вкус и ответственность за результат — мои.',
    'Люблю, когда быстро и красиво одновременно: за сутки собрать 30 вариантов и показать 3 сильных — это мой обычный ритм.',
  ],
  // Таймлайн опыта
  experience: [
    {
      period: '2024 — сейчас',
      title: 'AI-дизайнер, фриланс',
      text: 'Визуалы для брендов, обложки, постеры, айдентика. Работа с Midjourney, Flux, ComfyUI и апскейлом до печатного качества.',
    },
    {
      period: '2023 — 2024',
      title: 'Дизайнер в студии',
      text: 'Дизайн соцсетей и презентаций, ретушь, подготовка макетов к печати. Здесь научился дисциплине сетки.',
    },
    {
      period: '2022 — 2023',
      title: 'Графический дизайнер-джуниор',
      text: 'Баннеры, карточки товара, шаблоны. Первое знакомство с нейросетями как с помощником, а не игрушкой.',
    },
  ],
  tools: ['Midjourney', 'Flux', 'Stable Diffusion', 'ComfyUI', 'Photoshop', 'Figma', 'Illustrator', 'Blender', 'Runway', 'Krea', 'After Effects'],
  education: 'Британка / курсы по графическому дизайну · онлайн-школы по нейросетям',
}

// ------------------------------------------------------------
//  СКИЛЛЫ — сгруппированы по направлениям
// ------------------------------------------------------------
export const skillGroups = [
  {
    title: 'Генеративный визуал',
    icon: '✦',
    items: [
      { name: 'Midjourney', level: 95 },
      { name: 'Stable Diffusion / Flux', level: 90 },
      { name: 'ComfyUI (пайплайны)', level: 80 },
      { name: 'LoRA-тренировка', level: 70 },
      { name: 'Апскейл и ретушь', level: 88 },
    ],
  },
  {
    title: 'Классический дизайн',
    icon: '◈',
    items: [
      { name: 'Photoshop', level: 92 },
      { name: 'Figma / UI-дизайн', level: 85 },
      { name: 'Illustrator', level: 78 },
      { name: 'Типографика', level: 82 },
      { name: 'Композиция и сетки', level: 88 },
    ],
  },
  {
    title: 'Движение и 3D',
    icon: '◐',
    items: [
      { name: 'Runway / Kling (видео)', level: 75 },
      { name: 'After Effects', level: 65 },
      { name: 'Blender (базово)', level: 55 },
      { name: 'Генерация анимации', level: 70 },
    ],
  },
]

export const softSkills = [
  'Промпт-инжиниринг',
  'Арт-дирекшн',
  'Брифинг с клиентом',
  'Подготовка к печати',
  'Brandbook',
  'Презентация идей',
  'Дедлайны без сюрпризов',
]

// ------------------------------------------------------------
//  ПРОЕКТЫ
//  image — путь к файлу в src/assets или ссылка на картинку
// ------------------------------------------------------------
export const projects = [
  {
    id: 1,
    title: 'Neon Flora',
    category: 'Арт-серия',
    year: 2025,
    image: asset('projects/neon-flora.jpg'),
    description: 'Серия флористических постеров: генерация в Midjourney, ручная цветокоррекция и апскейл до 4K.',
    tags: ['Midjourney', 'Photoshop'],
    link: '#',
  },
  {
    id: 2,
    title: 'Liquid Identity',
    category: 'Брендинг',
    year: 2025,
    image: asset('projects/liquid-identity.jpg'),
    description: 'Айдентика для студии звука: жидкие формы как основа логотипа и графической системы.',
    tags: ['Flux', 'Illustrator', 'Brandbook'],
    link: '#',
  },
  {
    id: 3,
    title: 'Prism Editorial',
    category: 'Упаковка',
    year: 2024,
    image: asset('projects/prism-editorial.jpg'),
    description: 'Упаковка косметики с преломлённым светом. Пайплайн в ComfyUI + контроль цвета.',
    tags: ['ComfyUI', '3D-рендер'],
    link: '#',
  },
  {
    id: 4,
    title: 'Machine Bloom',
    category: 'Арт-серия',
    year: 2024,
    image: asset('projects/machine-bloom.jpg'),
    description: 'Исследование «машина как растение»: 24 генеративных кадра для выставочной печати.',
    tags: ['Stable Diffusion', 'LoRA'],
    link: '#',
  },
  {
    id: 5,
    title: 'Night Interface',
    category: 'UI/UX',
    year: 2024,
    image: asset('projects/night-interface.jpg'),
    description: 'Тёмный интерфейс AI-сервиса: дизайн-система, иконки, экраны в Figma.',
    tags: ['Figma', 'Дизайн-система'],
    link: '#',
  },
  {
    id: 6,
    title: 'Chrome Skin',
    category: 'Брендинг',
    year: 2023,
    image: asset('projects/chrome-skin.jpg'),
    description: 'Хром и стекло для линейки аксессуаров: концепты, мудборд, финальные рендеры.',
    tags: ['Midjourney', 'Lightroom'],
    link: '#',
  },
]

export const services = [
  {
    title: 'Визуал и обложки',
    text: 'Постеры, обложки, ключевые изображения для кампаний. 3 концепта на выбор, апскейл и подготовка под площадку.',
    price: 'от 8 000 ₽',
  },
  {
    title: 'Айдентика',
    text: 'Стиль бренда на нейросетях: палитра, типографика, графическая система и мини-гайд.',
    price: 'от 40 000 ₽',
  },
  {
    title: 'AI-пайплайн',
    text: 'Соберу рабочий процесс в ComfyUI под твой стиль, чтобы команда делала контент сама.',
    price: 'от 25 000 ₽',
  },
]

export const faq = [
  {
    q: 'Работаешь ли с правками?',
    a: 'Да. В стоимость входят 2 круга правок. Дальше — по часовой ставке, о ней договариваемся сразу.',
  },
  {
    q: 'Можно ли использовать изображения коммерчески?',
    a: 'Зависит от модели и тарифа. По этому вопросу дам расклад перед стартом и подберу безопасный вариант.',
  },
  {
    q: 'Сколько занимает проект?',
    a: 'Визуал — 1–3 дня. Айдентика — от 10 дней. Срочные задачи беру с наценкой.',
  },
]
