import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DropRipples } from "./DropRipples";

type Args = { cards: number };

const meta = {
  title: "Animation/DropRipples",
  tags: ["autodocs"],
  argTypes: { cards: { control: { type: "range", min: 1, max: 3, step: 1 } } },
  args: { cards: 3 },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Крапля роси перестрибує з картки на картку під час скролу, і на картці, куди вона сіла, розходяться кола та світиться рамка. Картками є елементи з `data-drop-target` у її `relative` батькові. Зі «Зменшити рух» нічого не показується.",
      },
    },
  },
  render: ({ cards }) => (
    <section className="relative bg-canvas px-6 py-section">
      <DropRipples key={cards} />
      <div className="mx-auto grid max-w-page gap-x-6 gap-y-section sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: cards }, (_, i) => (
          <div key={i} data-drop-target="" className={`aspect-cover rounded-card bg-surface ${i === 1 ? "lg:mt-offset" : ""}`} />
        ))}
      </div>
    </section>
  ),
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
