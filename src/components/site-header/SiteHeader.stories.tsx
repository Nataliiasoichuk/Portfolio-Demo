import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SiteHeader } from './SiteHeader';

const meta = {
  title: 'Components/SiteHeader',
  component: SiteHeader,
  tags: ['autodocs'],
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
      story: { inline: false, iframeHeight: 360 },
      description: {
        component: `
Шапка внутрішніх сторінок (/work, сторінка кейсу, «не знайдено»): логотип NS., що веде на головну, і головне меню (\`Nav\`): Work, About Me, Contact. На головній шапка своя, всередині першого екрана (Hero).

### Параметри
- \`current\`: який пункт меню поточний. Поки лише \`"work"\`: пункт стає активним.

### Токени
\`ink\`, \`accent\`, \`font-display\`, \`text-logo\`, \`max-w-page\`. Відступи: \`px-6\`, \`py-6\`, \`gap-6\`.

### Як брати в код
\`\`\`tsx
import { SiteHeader } from "@/components/site-header/SiteHeader";

<SiteHeader current="work" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    current: { control: 'select', options: [undefined, 'work'] },
  },
  args: { current: 'work' },
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
