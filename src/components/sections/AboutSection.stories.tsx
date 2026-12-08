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
Блок «04 — About»: заголовок About me, вступне речення, два абзаци й фото (з \`./assets/about-photo.jpg\`, без метаданих).

### Параметри
Немає: текст і фото задані в компоненті.

### Варіанти і стани
Телефон: текст на всю ширину, фото під ним. Від 640 px текст 4/5 колонки, фото половина ширини. Від 1024 px текст 2/3 ліворуч, фото 1/3 праворуч. Фото обрізане до пропорції 5:6 (\`aspect-cover\`) з заокругленням \`rounded-card\`.

### Токени
\`ink\`, \`ink-muted\`, \`accent\`, \`font-display\`, \`font-body\`, \`text-title\`, \`text-lead\`, \`text-body\`, \`text-label\` (підпис секції), \`aspect-cover\`, \`rounded-card\`, \`max-w-page\`, \`py-section\`. Відступи: \`gap-4\`, \`gap-6\`, \`gap-8\`.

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
