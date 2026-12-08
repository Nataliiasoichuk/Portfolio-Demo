import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { HowIThinkSection } from './HowIThinkSection';

const meta = {
  title: 'Sections/HowIThinkSection',
  component: HowIThinkSection,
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
Блок «02 — Process»: заголовок How I think, підзаголовок і чотири кроки процесу (номер, назва, опис).

### Параметри
Немає: кроки задані в компоненті.

### Варіанти і стани
Один стовпчик на телефоні, по два кроки в ряд від 640 px, чотири колонки від 1024 px.

### Токени
\`ink\`, \`ink-muted\`, \`accent\`, \`line\`, \`font-display\`, \`font-body\`, \`text-title\`, \`text-card-title\`, \`text-body\`, \`text-label\` (підпис секції), \`max-w-page\`, \`py-section\`, \`pb-block\`, \`mt-block\`. Відступи: \`gap-4\`, \`gap-6\`, \`gap-8\`, \`pt-6\`.

### Коли використовувати
На головній після Projects; кнопка How I think першого екрана веде сюди.

### Як брати в код
\`\`\`tsx
import { HowIThinkSection } from "@/components/sections/HowIThinkSection";

<HowIThinkSection />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof HowIThinkSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
