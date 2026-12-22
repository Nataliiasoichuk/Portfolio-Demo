import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../button/Button";
import { PageIntro } from "./PageIntro";

const meta = {
  title: "Animation/PageIntro",
  component: PageIntro,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Поява першого екрана: логотип, заголовок по словах (`title`) або по літерах справа (`letters`), текст, фото (згори вниз), кнопки. Триває до 1,5 с. Елементи позначаються `data-intro`. Якщо ввімкнено «Зменшити рух», усе видно одразу. Щоб переглянути ще раз, перезавантажте історію.",
      },
    },
  },
} satisfies Meta<typeof PageIntro>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    children: (
      <div className="flex flex-col items-start gap-6">
        <p data-intro="logo" className="font-display text-logo text-ink">
          NS<span className="text-accent">.</span>
        </p>
        <h1 data-intro="title" className="font-display text-heading text-ink">
          Page title word by word
        </h1>
        <p data-intro="text" className="font-body text-body text-ink-muted">
          Short text under the title.
        </p>
        <div data-intro="photo" className="flex aspect-cover w-full max-w-page items-center justify-center rounded-card bg-surface">
          <span className="font-body text-caption text-ink">Photo</span>
        </div>
        <div data-intro="button">
          <Button arrow>Button</Button>
        </div>
      </div>
    ),
  },
};
