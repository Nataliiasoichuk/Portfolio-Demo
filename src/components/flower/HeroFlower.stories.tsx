import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HeroFlower } from "./HeroFlower";

type Args = { width: number };

const meta = {
  title: "Animation/HeroFlower",
  tags: ["autodocs"],
  argTypes: { width: { control: { type: "range", min: 200, max: 640, step: 20 } } },
  args: { width: 520 },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Квітка першого екрана: розкривається з бутона, а потім ледь помітно «дихає». Зі «Зменшити рух» одразу відкрита.",
      },
    },
  },
  render: ({ width }) => (
    <div className="flex justify-center bg-canvas py-section">
      <div key={width} style={{ width }}>
        <HeroFlower className="w-full" />
      </div>
    </div>
  ),
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
