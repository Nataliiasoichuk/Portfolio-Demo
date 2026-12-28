import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FloatingActions } from './FloatingActions';

const meta = {
  title: 'Components/FloatingActions',
  component: FloatingActions,
  tags: ['autodocs'],
  // The panel is fixed to the window corner, so the docs page shows it in its own frame.
  decorators: [
    (Story) => (
      <div className="min-h-screen bg-canvas p-6">
        <Story />
      </div>
    ),
  ],
  parameters: {
    nextjs: { appDirectory: true },
    docs: {
      story: { inline: false, iframeHeight: 240 },
      description: {
        component: `
Плаваюча панель з двома діями: «Back to top» і «Contact Me». З’являється, коли перший екран прогорнуто повністю. До 1024 px ховається, поки гортають вниз, і повертається при скролі вгору та в кінці сторінки.
Кнопки з іконками, підпис показується підказкою при наведенні й фокусі (Escape ховає).
До 1024 px у ряд унизу праворуч, на ширших екранах стовпчиком у правому полі. Поки форма Contact на екрані, «Contact Me» ховається.
Стоїть у layout сайту, тому є на всіх сторінках, крім адмінки.

### Параметри
- \`alwaysVisible\`: показати без скролу (для Storybook).

### Токени
\`canvas\`, \`surface\`, \`rounded-control\`, \`text-caption\`, кнопки \`Button\` (\`primary\` і \`secondary\`, \`sm\`).
`,
      },
    },
  },
  args: { alwaysVisible: true },
} satisfies Meta<typeof FloatingActions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
