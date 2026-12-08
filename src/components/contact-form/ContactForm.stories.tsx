import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ContactForm } from './ContactForm';

type Args = React.ComponentProps<typeof ContactForm> & { sendSucceeds: boolean; showFieldErrors: boolean };

const meta = {
  title: 'Components/ContactForm',
  component: ContactForm,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Форма заявки в секції Contact на головній: три обов'язкові поля (Name, Email, Message), кнопка Get in touch і під нею рядок «I’ll reply within two working days.». Над полями — примітка «* Required fields».

### Параметри
- \`onSend\`: функція, що надсилає заявку. Якщо заявку не доставлено, вона має кинути помилку. На сайті це \`sendMessage\` з \`src/lib/sendMessage.ts\`.
- \`fallbackEmail\`: пошта в повідомленні про збій, за замовчуванням nataliiasoichuk@gmail.com.
- \`initialStatus\`, \`initialErrors\`: стартовий стан, лише для Storybook.

### Стани
- **Порожня** (\`idle\`): поля й кнопка.
- **Помилка в полі**: порожнє поле (\`Enter your name\`, \`Enter your email\`, \`Write a message\`), пошта в неправильному форматі (\`Enter an email like name@example.com\`), повідомлення довше за 1000 символів (\`Message must be 1,000 characters or fewer\`). Після натискання кнопки неправильні поля стають \`danger\` з іконкою й текстом, фокус переходить на перше з них. Текст, який людина ввела, лишається.
- **Надсилання** (\`sending\`): кнопка «Sending…» вимкнена.
- **Збій** (\`failed\`): «Your message wasn’t sent. Try again, or write to …» з іконкою й поштою над кнопкою, кнопка «Try again». Введений текст лишається.
- **Надіслано** (\`sent\`): форму замінює панель «Thank you, your message is sent»; читач екрана її оголошує (\`role="status"\`). «Send another message» повертає порожню форму.
- Захист від спам-ботів: приховане поле \`company\`, яке люди не бачать. Якщо його заповнено, заявка не йде.

Перемикачі в Controls: \`initialStatus\`, \`showFieldErrors\` (показати помилки полів), \`sendSucceeds\` (чи вдасться надсилання, коли натиснете кнопку тут).

### Токени
Через \`TextField\`, \`TextArea\` і \`Button\`; плюс \`danger\` (збій), \`surface\`, \`ink\` і \`rounded-card\` (панель «надіслано»), \`font-display\`, \`text-card-title\`, \`text-body\`, \`text-button\` («Send another message»), \`text-caption\`. Відступи: \`gap-2\`, \`gap-3\`, \`gap-6\`, \`p-8\`.

### Коли використовувати
Лише в секції Contact. Для інших форм бери окремі \`TextField\` і \`TextArea\`.

### Як брати в код
\`\`\`tsx
import { ContactForm } from "@/components/contact-form/ContactForm";
import { sendMessage } from "@/lib/sendMessage";

<ContactForm onSend={sendMessage} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    initialStatus: { control: 'select', options: ['idle', 'sending', 'failed', 'sent'] },
    showFieldErrors: { control: 'boolean' },
    sendSucceeds: { control: 'boolean' },
    fallbackEmail: { control: 'text' },
    onSend: { table: { disable: true } },
    initialErrors: { table: { disable: true } },
  },
  args: {
    initialStatus: 'idle',
    showFieldErrors: false,
    sendSucceeds: true,
    fallbackEmail: 'nataliiasoichuk@gmail.com',
    onSend: async () => {},
  },
  render: ({ sendSucceeds, showFieldErrors, ...args }) => (
    <ContactForm
      key={`${args.initialStatus}-${showFieldErrors}-${sendSucceeds}`}
      {...args}
      initialErrors={
        showFieldErrors
          ? { name: 'Enter your name', email: 'Enter an email like name@example.com', message: 'Write a message' }
          : {}
      }
      onSend={() =>
        new Promise((resolve, reject) =>
          setTimeout(() => (sendSucceeds ? resolve() : reject(new Error('Demo failure'))), 800),
        )
      }
    />
  ),
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
