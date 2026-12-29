import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { NotFoundScene } from "./NotFoundScene";

const meta = {
  title: "Animation/NotFoundScene",
  component: NotFoundScene,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="bg-canvas">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Екран «Page not found»: бутон квітки з першого екрана, який трохи розкривається при наведенні чи фокусі на кнопках. Зі «Зменшити рух» це нерухома картинка. Параметрів немає.",
      },
    },
  },
} satisfies Meta<typeof NotFoundScene>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
