import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TextArea } from './TextArea';

const meta = {
  title: 'Components/TextArea',
  component: TextArea,
  tags: ['autodocs'],
  // The field colours are made for the canvas background, also inside the docs page.
  decorators: [
    (Story) => (
      <div className="bg-canvas p-6">
        <div className="grid grid-cols-2">
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Багаторядкове поле з підписом, підказкою і станом помилки. Виглядає й поводиться так само, як \`TextField\`, але для довгого тексту (повідомлення у формі).

### Параметри
- \`label\`: підпис над полем (обов'язковий: плейсхолдер не замінює підпис).
- \`hint\`: підказка під полем.
- \`error\`: текст помилки. Якщо задано, межа стає \`danger\`, під полем з'являється іконка й повідомлення.
- \`disabled\`: поле вимкнене. Під ним завжди видно причину (\`disabledReason\`, за замовчуванням «Not available right now»).
- \`required\`: додає * до підпису й атрибут \`required\`.
- \`rows\`: висота поля в рядках, за замовчуванням 6. Відвідувач може розтягнути поле вниз.
- Решта атрибутів \`<textarea>\` (\`name\`, \`placeholder\`, \`defaultValue\` тощо) передаються далі.

### Варіанти і стани
Default, hover (межа світлішає до \`ink\`), focus-visible (контур \`accent\`), заповнене, помилка (\`error\`) і disabled. Усе перемикається в Controls; hover і focus справжні.

### Токени
\`ink-muted\` (межа поля й підказка), \`ink\`, \`danger\`, \`accent\` (контур фокуса), \`canvas\`, \`rounded-control\`, \`font-body\`, \`text-body\` (поле), \`text-label\` (підпис), \`text-caption\` (підказка й помилка). Відступи: \`px-4 py-3\`, \`gap-2\`.

### Коли використовувати
Для відповіді в кілька речень: повідомлення, опис задачі. Для імені, пошти, теми — \`TextField\`.

### Як брати в код
\`\`\`tsx
import { TextArea } from "@/components/text-area/TextArea";

<TextArea label="Message" name="message" required placeholder="Tell me about the role or project" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    defaultValue: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
    disabledReason: { control: 'text' },
    required: { control: 'boolean' },
    rows: { control: { type: 'number', min: 3, max: 12 } },
  },
  args: {
    label: 'Message',
    placeholder: 'Tell me about the role or project',
    defaultValue: '',
    hint: '',
    error: '',
    disabled: false,
    disabledReason: 'Not available right now',
    required: true,
    rows: 6,
  },
  render: (args) => <TextArea key={String(args.defaultValue)} {...args} />,
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
