import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ExperienceSection } from './ExperienceSection';

const meta = {
  title: 'Sections/ExperienceSection',
  component: ExperienceSection,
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
Блок «03 — Experience»: заголовок What I bring, підзаголовок і три пункти досвіду (International Trade, Montessori Education, UX/UI Design).

### Параметри
Немає: пункти задані в компоненті.

### Варіанти і стани
Пункти один під одним до 1024 px, від 1024 px — три колонки, заголовок ліворуч, підзаголовок праворуч.

### Токени
\`ink\`, \`ink-muted\`, \`accent\`, \`line\`, \`font-display\`, \`font-body\`, \`text-title\`, \`text-card-title\`, \`text-body\`, \`text-label\` (підпис секції), \`max-w-page\`, \`py-section\`, \`pb-block\`, \`mt-block\`. Відступи: \`gap-4\`, \`gap-6\`, \`gap-8\`, \`pt-6\`.

### Коли використовувати
На головній після How I think.

### Як брати в код
\`\`\`tsx
import { ExperienceSection } from "@/components/sections/ExperienceSection";

<ExperienceSection />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof ExperienceSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
