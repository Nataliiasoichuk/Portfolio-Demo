import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Footer } from './Footer';

const meta = {
  title: 'Sections/Footer',
  component: Footer,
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
Футер сторінки: пошта, LinkedIn і Facebook.

### Параметри
Немає: посилання задані в компоненті.

### Варіанти і стани
Посилання одне під одним на телефоні, в один рядок і розтягнуті на всю ширину від 640 px. Кожне посилання не нижче 24 px (\`min-h-6\`). Hover — підкреслення, focus-visible — контур \`accent\`.

### Токени
\`accent\`, \`line\`, \`font-body\`, \`text-button\`, \`max-w-page\`. Відступи: \`gap-3\`, \`pt-8\`, \`pb-8\`, \`px-6\`.

### Коли використовувати
Внизу кожної сторінки.

### Як брати в код
\`\`\`tsx
import { Footer } from "@/components/sections/Footer";

<Footer />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
