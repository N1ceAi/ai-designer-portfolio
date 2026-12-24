# Портфолио AI-дизайнера

Сайт-портфолио на **React + React Router + Vite**. Готов к публикации на GitHub Pages.

Страницы: Главная · Обо мне · Скиллы · Работы · Услуги (прайс и условия) · Контакты.

---

## 1. Что нужно установить

**Node.js 18 или новее** — [nodejs.org](https://nodejs.org) (кнопка LTS).
Проверка в терминале:

```bash
node -v
```

Если версия показалась — всё ок.

---

## 2. Запуск локально

Открой терминал в папке проекта:

```bash
cd путь/к/ai-designer-portfolio
npm install     # ставится один раз
npm run dev
```

В терминале появится адрес — обычно **http://localhost:5173/**
Открывай его в браузере. Изменения в коде применяются мгновенно, перезагружать не надо.

Сборка production-версии (проверить, что всё собирается):

```bash
npm run build     # результат в папке dist/
npm run preview   # посмотреть собранную версию
```

---

## 3. Как менять содержимое

Почти весь текст лежит в **одном файле**: `src/data/content.js`

| Что меняешь | Где |
|---|---|
| Имя, роль, почта, Telegram, соцсети | `profile` |
| Цифры на главной (опыт, проекты) | `stats` |
| Текст «Обо мне», опыт, инструменты | `about` |
| Навыки и проценты | `skillGroups` |
| Дополнительные навыки | `softSkills` |
| Проекты (название, описание, теги, картинка) | `projects` |
| Услуги и цены (карточки на главной) | `services` |
| Прайс-лист на странице «Услуги» | `priceList` |
| Что нужно для заказа | `orderChecklist` |
| Условия сотрудничества | `terms` |
| Вопрос-ответ | `faq` |

### Проект с галереей

У проекта можно указать массив `images` — тогда в модалке появятся миниатюры
и можно листать кадры. Если `images` нет — показывается одна обложка `image`.

```js
{
  id: 7,
  title: 'Название',
  image: asset('projects/cover.jpg'),      // обложка в сетке
  images: [                                // галерея в модалке (необязательно)
    asset('projects/cover.jpg'),
    asset('projects/second.jpg'),
  ],
  focus: 'center 22%',                     // точка фокуса обрезки обложки (необязательно)
}
```

### Картинки

Положи файлы в `public/`:

- `public/avatar.jpg` — фото для главной и страницы «Обо мне»
- `public/projects/*.jpg` — обложки работ (сейчас там сгенерированные заглушки)

В `content.js` путь указывается без `public`, через хелпер `asset()`:

```js
image: asset('projects/my-work.jpg')
```

Так пути работают и локально, и на GitHub Pages.

### Цвета

Все цвета — в `src/styles/global.css`, блок `:root`.
Поменяй `--accent` и `--accent-2`, и весь сайт перекрасится.

```css
--accent: #8b5cf6;    /* фиолетовый */
--accent-2: #22d3ee;  /* бирюзовый */
--bg: #08080c;        /* фон */
```

---

## 4. Публикация на GitHub Pages

### Шаг 1. Создай репозиторий

На GitHub: **New repository** → имя `portfolio` → Public → Create.
(Имя важно: от него зависит адрес сайта.)

### Шаг 2. Проверь base в конфиге

Открой `vite.config.js`. Там строка:

```js
base: '/portfolio/',
```

`portfolio` должно совпадать с **именем репозитория**. Назвал репозиторий `my-site` — поменяй на `'/my-site/'`.

### Шаг 3. Залей код

В папке проекта:

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/ТВОЙ_НИК/portfolio.git
git push -u origin main
```

### Шаг 4. Задеплой

```bash
npm run deploy
```

Команда сама соберёт проект и выложит папку `dist` в ветку `gh-pages`.

### Шаг 5. Включи Pages

В репозитории: **Settings → Pages** →
**Source: Deploy from a branch** → **Branch: `gh-pages` / `(root)`** → **Save**.

Через 1–2 минуты сайт откроется по адресу:

```
https://ТВОЙ_НИК.github.io/portfolio/
```

### Обновление сайта

Поменял контент — снова:

```bash
git add .
git commit -m "обновил работы"
git push
npm run deploy
```

---

## 5. Почему HashRouter

В адресе будет `#/skills`, как на референсе:

```
https://ТВОЙ_НИК.github.io/portfolio/#/skills
```

GitHub Pages — это статический хостинг: он не умеет отдавать `index.html` на любой путь.
С обычным `BrowserRouter` ссылка `/portfolio/skills` при обновлении страницы дала бы **404**.
Хэш-роутинг эту проблему снимает полностью — ничего дополнительно настраивать не нужно.

Если очень хочется красивые адреса без `#`, нужно перейти на `BrowserRouter`
и добавить в `public/404.html` редирект-хак (стандартный трюк `spa-github-pages`).
Но для портфолио это не стоит хлопот.

---

## 6. Структура проекта

```
ai-designer-portfolio/
├── public/
│   ├── avatar.jpg          # фото
│   ├── favicon.svg         # иконка вкладки
│   ├── .nojekyll           # чтобы GitHub не трогал файлы сборки
│   └── projects/           # обложки работ
├── src/
│   ├── components/
│   │   ├── Header.jsx      # шапка + мобильное меню
│   │   ├── Footer.jsx
│   │   └── Reveal.jsx      # анимация появления при скролле
│   ├── data/
│   │   └── content.js      # ВЕСЬ КОНТЕНТ
│   ├── pages/
│   │   ├── Home.jsx        # главная
│   │   ├── About.jsx       # обо мне
│   │   ├── Skills.jsx      # скиллы
│   │   ├── Projects.jsx    # работы + фильтр + модалка
│   │   ├── Services.jsx   # прайс, чеклист, условия
│   │   ├── Contacts.jsx    # контакты + FAQ
│   │   └── NotFound.jsx    # 404
│   ├── styles/
│   │   └── global.css      # переменные, кнопки, карточки
│   ├── App.jsx             # роутер
│   └── main.jsx            # точка входа
├── index.html
├── vite.config.js          # здесь base
└── package.json
```

---

## 7. Частые проблемы

**Белый экран после деплоя.**
Почти всегда `base` в `vite.config.js` не совпадает с именем репозитория.
Проверь, что там `'/имя-репозитория/'` со слэшами по краям.

**Картинки не грузятся.**
Файлы должны лежать в `public/`, а путь в `content.js` — через `asset('...')`.

**`npm run deploy` падает с ошибкой авторизации.**
Нужен доступ к GitHub: настрой SSH-ключ или войди через `git config user.name` / `user.email`
и используй Personal Access Token вместо пароля.

**Правки не видны на сайте.**
После `npm run deploy` подожди минуту и обнови страницу с `Ctrl+Shift+R` (жёсткий сброс кэша).
