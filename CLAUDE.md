@AGENTS.md

# Портфоліо Nataliia Soichuk

## Стек

- Next.js (App Router) — версія має відмінності від звичної, див. `AGENTS.md`
- TypeScript
- Tailwind CSS
- Хостинг: Vercel
- CMS: Keystatic (поки локальний режим, GitHub підключимо пізніше)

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
- `ProjectCard` (`src/components/project-card`): картка проєкту з обкладинкою (або заглушкою), номером, назвою, типом і посиланням на кейс; `disabled`, коли сторінки кейсу ще немає.
- `ProjectsSection` (`src/components/projects`): блок «Три проєкти» на головній, три `ProjectCard`.
- `Nav` (`src/components/nav`): головна навігація; посилання в рядок на широких екранах (від 1024 px), бургер-меню на вузьких; активний пункт, вимкнений пункт із приміткою, контурна кнопка дії (Resume); Escape закриває меню. Поки не підключена до сторінки: меню hero ще на власному `hero.css`.
- `TextField` (`src/components/text-field`): однорядкове поле з підписом, підказкою і помилкою; межа `ink-muted`, фон `canvas`; помилка завжди з іконкою й текстом; вимкнене поле завжди з видимою причиною. Використовується у формі Contact.
- `TextArea` (`src/components/text-area`): багаторядкове поле, як `TextField`, для повідомлення.
- `ContactForm` (`src/components/contact-form`): форма заявки (Name, Email, Message до 1000 символів); стани: помилка в полі, надсилання, збій, «надіслано». Надсилає через `src/lib/sendMessage.ts` → `src/app/api/contact/route.ts` (Resend, ключ `RESEND_API_KEY` у Vercel і `.env.local`).
- `Hero` (`src/components/hero`): перший екран; координати на трьох макетах (1440 / 768 / 390) — у власному `hero.css`, кольори лише з токенів (відтінки через `color-mix`). Посилання шапки й контактів не нижчі за 34 px, щоб на 1024 (масштаб 71 %) лишалися ≥ 24 px.
- Секції головної (`src/components/sections`): `HowIThinkSection`, `ExperienceSection` (What I bring), `AboutSection`, `ContactSection`, `Footer`. Кожна з історією в Storybook (розділ Sections).

## CMS і кейси

- Конфіг Keystatic: `keystatic.config.ts` у корені (колекція `work`, адмінка англійською). Адмінка: `/keystatic`.
- Кейси: `content/work/<slug>.mdoc` (текст кейсу в `content`, решта полів у YAML зверху).
- Картинки кейсів: `public/images/work/<slug>/` (теку зі slug Keystatic додає сам).
- Slug вписується вручну: лише `a-z`, цифри й дефіс.
- Два кореневі layout через route groups: сайт — `src/app/(site)/layout.tsx` (сторінка `src/app/(site)/page.tsx`), адмінка — `src/app/(admin)/layout.tsx` (на весь екран, без шапки, футера й фону сайту; `await connection()` у `<Suspense>`). Адреси сторінок не змінюються. Спільні `globals.css` і `fonts.ts` лишаються в `src/app/`.

## Правила

Заповнимо далі.

## Посилання

- План сайту: `План сайту-портфоліо.md` (у корені проєкту)
