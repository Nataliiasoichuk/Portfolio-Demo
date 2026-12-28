import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { NotFoundScene } from "./NotFoundScene";

const meta = {
  title: "Animation/NotFoundScene",
  component: NotFoundScene,
  tags: ["autodocs"],
  argTypes: { variant: { control: "inline-radio", options: ["drop", "bud"] } },
  args: {
    variant: "drop",
    projects: [
      { index: "01", title: "Project one", description: "Short description.", tags: ["Mobile"], disabled: true },
      { index: "02", title: "Project two", description: "Short description.", tags: ["Web"], disabled: true },
    ],
  },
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
          "Екран «Page not found». `drop`: крапля роси падає на воду, розходяться кола, нижче картки проєктів. `bud`: закритий бутон лотоса, який трохи розкривається при наведенні чи фокусі на кнопках. Зі «Зменшити рух» це нерухома картинка.",
      },
    },
  },
  render: (args) => <NotFoundScene key={args.variant} {...args} />,
} satisfies Meta<typeof NotFoundScene>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
