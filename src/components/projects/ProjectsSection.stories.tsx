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
До 1024 px картки стоять в один рядок і гортаються пальцем (картка ~80 % ширини на телефоні, ~40 % на планшеті); від 1024 px три картки в рядок, середня нижче (\`lg:mt-offset\`). Область гортання доступна з клавіатури (Tab, стрілки).

### Токени
\`canvas\`, \`ink\`, \`ink-muted\`, \`accent\`, \`line\`, \`font-display\`, \`font-body\`, \`text-title\`, \`text-body\`, \`text-label\` (підпис секції), \`max-w-page\`, \`py-section\`, \`mt-block\`, \`lg:mt-offset\`. Відступи: \`gap-6\`, \`gap-4\`, \`px-6\`, \`pb-4\`.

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
