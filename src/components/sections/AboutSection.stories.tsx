import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AboutSection } from './AboutSection';

const meta = {
  title: 'Sections/AboutSection',
  component: AboutSection,
  tags: ['autodocs'],
  // Sections sit on the canvas background of the page.
  decorators: [
    (Story) => (
      <div className="bg-canvas">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Блок «04 — About»: заголовок About me, вступне речення й два абзаци. Без фото: портрет уже є на першому екрані.

### Параметри
Немає: текст задано в компоненті.

### Варіанти і стани
Текст на всю ширину на телефоні, 4/5 колонки від 640 px, 2/3 колонки від 1024 px; притиснутий ліворуч.

### Токени
\`ink\`, \`ink-muted\`, \`accent\`, \`font-display\`, \`font-body\`, \`text-title\`, \`text-lead\`, \`text-body\`, \`text-label\` (підпис секції), \`max-w-page\`, \`py-section\`. Відступи: \`gap-4\`, \`gap-6\`.

### Коли використовувати
На головній після What I bring; пункт About у шапці веде сюди.

### Як брати в код
\`\`\`tsx
import { AboutSection } from "@/components/sections/AboutSection";

<AboutSection />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof AboutSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
