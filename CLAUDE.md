@AGENTS.md

# Портфоліо Nataliia Soichuk

## Стек

- Next.js (App Router) — версія має відмінності від звичної, див. `AGENTS.md`
- TypeScript
- Tailwind CSS
- Хостинг: Vercel
- CMS: Keystatic (поки локальний режим, GitHub підключимо пізніше)
- Анімації: GSAP (`gsap`, `@gsap/react`, ScrollTrigger), див. «Анімації»

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel збирає кожен пуш), тому перед пушем питай мене.

## Токени

Єдине джерело значень: блок `@theme` у `src/app/globals.css`. У компонентах пишемо лише ці назви, без hex, rgb і значень у квадратних дужках. Стандартні кольори й розміри Tailwind скинуто, тому `bg-blue-600`, `text-sm`, `text-white` не працюють. Перегляд: Storybook, сторінка Foundations/Tokens.

- Кольори (за ролями): `canvas` (фон сторінки), `surface` (картки), `line` (розділювачі), `accent`, `ink` (текст), `ink-muted` (приглушений текст), `danger` (помилка). Класи: `bg-canvas`, `bg-surface`, `border-line`, `bg-accent`, `text-ink`, `text-ink-muted`, `text-danger`, `border-danger`.
- Контраст: на `surface` текст лише `ink`; `ink-muted` і `accent` там нижче 4,5:1. Текст помилки лише на `canvas`.
- Рамки: `line` лише декор (розділювачі, рамки карток), 1,5:1 до `canvas`. Межа поля форми й кнопки без заливки: `border-ink-muted` (не менше 3:1 до фону). Помилка: `border-danger` і `text-danger`, лише на `canvas`.
- Шрифти: `font-display` (Space Grotesk), `font-body` (Inter).
- Розміри тексту (розмір, висота рядка, трекінг і жирність разом): `text-caption`, `text-label` (підписи секцій і полів), `text-body`, `text-button` (кнопки й посилання), `text-lead`, `text-card-title`, `text-heading`, `text-title`, `text-display`, `text-logo`.
- Радіуси (лише два): `rounded-control` (кнопки, поля, 8 px), `rounded-card` (картки, обкладинка, меню, портрет, 12 px).
- Пропорції картинок (по одній на тип): `aspect-portrait` (портрет), `aspect-cover` (обкладинка проєкту й фото в About, 5:6).
- Ширина контенту сторінки: `max-w-page`.
- Відступи: крок 4 px, у компонентах лише числа 2, 3, 4, 6, 8 (8, 12, 16, 24, 32 px), наприклад `p-4`, `gap-6`. Великі кроки розкладки: `section`, `block`, `offset` (`py-section`, `mt-block`, `lg:mt-offset`).
- Ліміти: 7 ролей кольору, не більше 10 розмірів тексту (рішення 8 грудня 2026: додано `text-label` і `text-button`, щоб жирність і трекінг не задавати окремими класами), 2 радіуси, по одній пропорції на тип картинки. Новий токен понад ліміт додаємо лише після окремого рішення.
- Прийняті винятки: кроки розкладки `section` (112), `block` (48), `offset` (64) лишаються поза набором відступів 8–32.
- Ще немає: токен для кольору заглушки обкладинки (тимчасова).

## Компоненти

Кожен компонент лежить у своїй теці `src/components/<назва>/`, поруч історія `<Компонент>.stories.tsx` (одна історія з Controls і сторінкою docs).

- `Button` (`src/components/button`): варіанти `primary`, `secondary`, `outline`, розміри `md`, `sm`, стрілка, `disabled`; з `href` стає посиланням.
- `ProjectCard` (`src/components/project-card`): картка проєкту з обкладинкою (або заглушкою), номером, назвою, типом або роллю з роком, тегами, коротким описом і посиланням на кейс; `disabled`, коли сторінки кейсу ще немає. Обкладинка завжди заповнює рамку 5:6 (`object-cover`), тому файл обкладинки має бути 5:6 (наприклад 1616×1939): горизонтальний макет ставимо по центру, а фон над і під ним добудовуємо кольором з країв, щоб нічого не обрізалось.
- `ProjectsSection` (`src/components/projects`): блок «Projects» на головній: до трьох `ProjectCard` і кнопка «All work». Картки приходять пропом `projects` зі сторінки (опубліковані кейси з Keystatic); без пропа показує три вимкнені заглушки (для Storybook).
- `HeroFlower` (`src/components/flower`): квітка першого екрана з гострими перламутровими пелюстками (форма в `shapes.ts`): знизу її тримають нижні пелюстки (`Sepals.tsx`, вони ж на 404), розкривається з бутона (GSAP), потім «дихає»; хто гортає раніше, бачить решту вчетверо швидше. Зі «Зменшити рух» одразу відкрита. Місце на кожному макеті в `hero.css` (`.hero__flower`).
- `Blossoms` (`src/components/blossoms`): маленькі квіточки блоку «Projects» на головній, по одній на картку. Щойно квітка першого екрана розкрилась, по одній (через 0,9 с) народжуються там, де сходяться її пелюстки (`[data-blossom-source]`), за 4,5 с дугою спускаються на картку зверху, і рамка картки стає видимою (колір `ink`, як заголовок картки). Політ іде за часом і не залежить від скролу; квіточки лишаються на картках і назад не вертаються. Картки приймають їх через проп `dropTarget` у `ProjectCard` (без паралаксу обкладинки). Зі «Зменшити рух» квіточок і рамок немає.
- `FloatingActions` (`src/components/floating-actions`): плаваюча панель «Back to top» і «Contact Me» на всіх сторінках сайту (підключена в `(site)/layout.tsx`). Дві кнопки-іконки з підказками при наведенні й фокусі. Плавно з’являється, коли Hero прогорнуто повністю; до 1024 px у ряд унизу праворуч, ширше стовпчиком; «Contact Me» ховається, поки форма на екрані. Щоб панель не перекривала вміст, секції, футер і шапка мають від 1024 px бічні відступи `lg:px-offset`; нові секції роби так само.
- `NotFoundScene` (`src/components/not-found-scene`): сторінка 404 з бутоном квітки першого екрана (форма пелюсток і їхній список у `flower/shapes.ts`), який трохи розкривається при наведенні чи фокусі на кнопках «See all work» і «Home». Підключена в `(site)/not-found.tsx` (його ж для невідомих адрес показує `app/global-not-found.tsx`).
- `WorkGrid` (`src/components/work`): сітка карток (1 / 2 / 3 колонки), для списку /work, блоку «Other work» і головної.
- `SiteHeader` (`src/components/site-header`): шапка внутрішніх сторінок: логотип NS. і `Nav` (Work, About Me, Contact).
- `CaseBody` (`src/components/case`): текст кейсу з Keystatic (Markdoc → React зі стилями з токенів); картинки з реальними width і height з файлу. Серверний компонент з файлами, тому історії в Storybook немає.
- `Nav` (`src/components/nav`): головна навігація; посилання в рядок на широких екранах (від 1024 px), бургер-меню на вузьких; активний пункт, вимкнений пункт із приміткою, контурна кнопка дії (Resume); Escape закриває меню. Підключена через `SiteHeader` на внутрішніх сторінках; на головній меню Hero ще на власному `hero.css` (у ньому теж є посилання Work).
- `TextField` (`src/components/text-field`): однорядкове поле з підписом, підказкою і помилкою; межа `ink-muted`, фон `canvas`; помилка завжди з іконкою й текстом; вимкнене поле завжди з видимою причиною. Використовується у формі Contact.
- `TextArea` (`src/components/text-area`): багаторядкове поле, як `TextField`, для повідомлення.
- `ContactForm` (`src/components/contact-form`): форма заявки (Name, Email, Message до 1000 символів); стани: помилка в полі, надсилання, збій, «надіслано». Надсилає через `src/lib/sendMessage.ts` → `src/app/api/contact/route.ts` (Resend, ключ `RESEND_API_KEY` у Vercel і `.env.local`).
- `Hero` (`src/components/hero`): перший екран з квіткою (`HeroFlower`); координати на трьох макетах (1440 / 768 / 390) — у власному `hero.css` (на телефоні фото немає, воно лише в About; кнопка одна, «View Projects», а «How I think» і «Contact Me» — посилання під нею), кольори лише з токенів (відтінки через `color-mix`). Посилання шапки й контактів не нижчі за 34 px, щоб на 1024 (масштаб 71 %) лишалися ≥ 24 px.
- Секції головної (`src/components/sections`): `HowIThinkSection`, `ExperienceSection` (What I bring), `AboutSection`, `ContactSection`, `Footer`. Кожна з історією в Storybook (розділ Sections).

## Анімації

- Для анімацій на сайті використовуємо GSAP. Інших бібліотек анімацій не додаємо. Скіли GSAP: `.claude/skills/gsap-*`.
- Підключення лише через `src/lib/gsap.ts` (там зареєстровані `useGSAP` і `ScrollTrigger`): `import { gsap, useGSAP } from "@/lib/gsap"`.
- Код анімації живе в клієнтському компоненті (`"use client"`) у своїй теці `src/components/<назва>/`, з історією. Сторінки й секції лишаються серверними та лише обгортають вміст таким компонентом.
- Пишемо через `useGSAP` зі `scope` на ref, щоб анімації прибиралися самі.
- Поважаємо `prefers-reduced-motion`: без руху (`gsap.matchMedia()`), вміст одразу видно.
- Анімуємо `transform` і `opacity`, не розміри й відступи. Без JavaScript вміст має лишатися видимим (у CSS ховаємо лише під `@media (scripting: enabled)`).
- Поява першого екрана: `PageIntro` / `usePageIntro` (`src/components/page-intro`), до 1,5 с (виняток: літери заголовка головної, до 2,5 с). На телефоні (вужче 600 px) появи немає: вміст видно одразу (швидкість). Позначки `data-intro="logo|title|letters|text|button|photo"` (`title` по словах, `letters` по літерах справа, лише заголовок головної) всередині `data-intro-root`; до старту їх ховає CSS у `globals.css` (лише з JavaScript і без «Зменшити рух», запобіжник 4 с).
- Основний абзац під заголовком на внутрішніх сторінках (опис на `/work` і в кейсі) не анімуємо: він має бути видимий одразу (швидкість на телефоні, LCP).
- Поява при скролі: `ScrollReveal` / `useScrollReveal` (`src/components/scroll-reveal`). `data-reveal="title|item|line|photo|photo-right"` (`photo-right`: проявляється і заїжджає справа, фото в About), `data-parallax` для фото, усередині `data-reveal-root`. Кожна поява 500–800 мс і лише один раз. Те, що вже на екрані при відкритті, з’являється одразу, без скролу. Кожен новий екран розмічаємо так, а не анімуємо секцію цілим блоком. Лінія й картки на `/work` загорнуті в `data-reveal-below-only`: видимі на першому екрані показуються одразу, анімуються лише ті, що нижче.
- Розділювачі робимо компонентом `Line` (`src/components/line`), а не `border-t` / `border-b`, щоб вони малювались.
- Фото розкривається через `clip-path` (виняток із правила про `transform` і `opacity`).

## CMS і кейси

- Конфіг Keystatic: `keystatic.config.ts` у корені (колекція `work`, адмінка англійською). Адмінка: `/keystatic`.
- Кейси: `content/work/<slug>.mdoc` (текст кейсу в `content`, решта полів у YAML зверху).
- Картинки кейсів: `public/images/work/<slug>/` (теку зі slug Keystatic додає сам).
- Slug вписується вручну: лише `a-z`, цифри й дефіс.
- Сторінки сайту з Keystatic: `/work` (список) і `/work/[slug]` (кейс), файли в `src/app/(site)/work/`; дані читає `src/lib/work.ts` (`getPublishedWork`, `getPublishedSummary`, `readCaseText`). Показуються лише кейси з `draft: false`, порядок за полем `order`. Чернетки не потрапляють у список, у `generateStaticParams` і не відкриваються за прямою адресою (сторінка «Page not found» з `noindex`; статус відповіді 200, бо Cache Components стартує потік до перевірки). Дані й текст кейсів кешуються (`use cache`, `cacheLife("minutes")`): зміни з адмінки видно на сайті не одразу, до хвилини.
- Два кореневі layout через route groups: сайт — `src/app/(site)/layout.tsx` (сторінка `src/app/(site)/page.tsx`), адмінка — `src/app/(admin)/layout.tsx` (на весь екран, без шапки, футера й фону сайту; `await connection()` у `<Suspense>`). Адреси сторінок не змінюються. Спільні `globals.css` і `fonts.ts` лишаються в `src/app/`.

## Правила

Заповнимо далі.

## Посилання

- План сайту: `План сайту-портфоліо.md` (у корені проєкту)
