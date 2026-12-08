import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ContactSection } from './ContactSection';

const meta = {
  title: 'Sections/ContactSection',
  component: ContactSection,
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
Блок «05 — Contact»: заголовок Get in touch, рядок про відкритість до ролей, короткий текст, пошта і форма \`ContactForm\`, що надсилає заявку через \`sendMessage\` (Resend).

### Параметри
Немає. Стани форми (помилки, збій, «надіслано») — в історії \`Components/ContactForm\`.

### Варіанти і стани
Одна колонка до 1024 px (ширина 4/5 від 640 px); від 1024 px тексти ліворуч (5/12), форма праворуч (7/12). У Storybook сервера немає, тож надсилання тут завершиться станом «збій».

### Токени
\`ink\`, \`ink-muted\`, \`accent\`, \`line\`, \`font-display\`, \`font-body\`, \`text-title\`, \`text-body\`, \`text-button\` (виділений рядок і пошта), \`text-label\` (підпис секції), \`text-caption\`, \`max-w-page\`, \`py-section\`, \`pt-block\`, \`gap-block\`. Посилання на пошту не нижче 24 px (\`min-h-6\`). Відступи: \`gap-2\`, \`gap-4\`, \`gap-8\`.

### Коли використовувати
На головній перед футером; кнопка Contact Me першого екрана веде сюди.

### Як брати в код
\`\`\`tsx
import { ContactSection } from "@/components/sections/ContactSection";

<ContactSection />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof ContactSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
