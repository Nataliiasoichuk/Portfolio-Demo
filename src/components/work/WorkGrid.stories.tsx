import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { WorkGrid } from './WorkGrid';

const meta = {
  title: 'Components/WorkGrid',
  component: WorkGrid,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="bg-canvas p-6">
        <div className="mx-auto max-w-page">
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      story: { inline: false, iframeHeight: 720 },
      description: {
        component: `
Сітка карток проєктів для списку /work, блоку «Other work» і головної. Без бокового скролу: одна картка в рядку на телефоні, дві від 640 px, три від 1024 px.

### Параметри
- \`items\`: картки (параметри \`ProjectCard\`) у потрібному порядку.
- \`priorityCount\`: скільки перших обкладинок вантажити з пріоритетом (ті, що видно без прокручування).

### Токени
\`gap-8\`, \`gap-6\`. Усе інше задає \`ProjectCard\`.

### Як брати в код
\`\`\`tsx
import { WorkGrid } from "@/components/work/WorkGrid";
import { getPublishedWork, toCard } from "@/lib/work";

const work = await getPublishedWork();
<WorkGrid items={work.map(toCard)} priorityCount={3} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    items: { control: 'object' },
    priorityCount: { control: 'number' },
  },
  args: {
    items: [
      {
        index: '01',
        title: 'Me&Meal — Personalized meal planning',
        role: 'UX/UI Designer',
        year: 2026,
        tags: ['Mobile', 'E-commerce'],
        description: 'Created a personalized menu that respects the user’s allergies and diet.',
        href: '/work/personalized-meal-planning-app',
      },
      {
        index: '02',
        title: 'FitGroupBooking — Group fitness booking',
        role: 'UX/UI Designer',
        year: 2025,
        tags: ['Responsive web', 'Fitness'],
        description: 'A responsive platform for discovering, comparing and booking fitness classes nearby.',
        href: '/work/fitgroupbooking',
      },
    ],
  },
} satisfies Meta<typeof WorkGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
