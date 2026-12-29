import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Hero from './Hero';

const meta = {
  title: 'Sections/Hero',
  component: Hero,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Перший екран головної: шапка (логотип, About, Download Resume), статус і місце роботи, заголовок, підзаголовок, три кнопки (View Projects, How I think, Contact Me), портрет на склі, рядок контактів і квітка, що розкривається з бутона (\`HeroFlower\`).

### Параметри
Немає: тексти й посилання задані в компоненті.

### Варіанти і стани
Розкладка змінюється за трьома макетами з Figma (1440, 768, 390) і масштабується під ширину вікна (\`--hero-zoom\`); на 1024 px показано зменшений макет 1440. Посилання шапки й контактів щонайменше 34 px заввишки, тож навіть зменшені лишаються не меншими за 24 px. Анімація не запускається, якщо ввімкнено «Зменшити рух». Hover і focus-visible справжні; вузькі екрани — через Viewport у тулбарі.

### Токени
\`canvas\`, \`ink\`, \`ink-muted\`, \`accent\`, \`line\`, \`surface\`, \`rounded-control\`, \`rounded-card\`, \`font-display\`, \`font-body\`. Координати блоків — у \`hero.css\` (виняток для макетів першого екрана); кольори квітки взяті з \`accent\`, \`ink\` та \`ink-muted\`.

### Коли використовувати
Лише як перший екран головної сторінки.

### Як брати в код
\`\`\`tsx
import Hero from "@/components/hero/Hero";

<Hero />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
