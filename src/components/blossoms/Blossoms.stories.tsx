import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Blossoms } from "./Blossoms";

type Args = { cards: number };

const meta = {
  title: "Animation/Blossoms",
  tags: ["autodocs"],
  argTypes: { cards: { control: { type: "range", min: 1, max: 3, step: 1 } } },
  args: { cards: 3 },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Квіточки, що по одній народжуються в центрі квітки першого екрана й самі, без прив’язки до скролу, плавно опускаються на картки: розкриваються на картці, а її рамка підсвічується. Картками є елементи з `data-drop-target` у їхньому `relative` батькові. Зі «Зменшити рух» нічого не показується.",
      },
    },
  },
  render: ({ cards }) => (
    <section className="relative bg-canvas px-6 py-section">
      <Blossoms key={cards} />
      <div className="mx-auto mt-section grid max-w-page gap-x-6 gap-y-section pb-section sm:grid-cols-2 lg:grid-cols-3">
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
