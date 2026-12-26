import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ProjectsSection } from './ProjectsSection';

const meta = {
  title: 'Sections/ProjectsSection',
  component: ProjectsSection,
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
Блок «01 — Selected work»: заголовок Projects, підзаголовок і три картки \`ProjectCard\`.

### Параметри
Немає: проєкти задані в компоненті.

### Варіанти і стани
Горизонтального гортання немає: на телефоні картки одна під одною, від 640 px по дві в ряд (третя під ними), від 1024 px три в ряд, середня нижче (\`lg:mt-offset\`). Картки висять на гілці \`HangingBranch\`.

### Токени
\`canvas\`, \`ink\`, \`ink-muted\`, \`accent\`, \`line\`, \`font-display\`, \`font-body\`, \`text-title\`, \`text-body\`, \`text-label\` (підпис секції), \`max-w-page\`, \`py-section\`, \`mt-block\`, \`mt-section\`, \`lg:mt-offset\`. Відступи: \`gap-x-6\`, \`gap-y-section\` (місце для гілки), \`gap-6\`, \`gap-4\`, \`px-6\`.

### Коли використовувати
На головній після першого екрана.

### Як брати в код
\`\`\`tsx
import { ProjectsSection } from "@/components/projects/ProjectsSection";

<ProjectsSection />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof ProjectsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
