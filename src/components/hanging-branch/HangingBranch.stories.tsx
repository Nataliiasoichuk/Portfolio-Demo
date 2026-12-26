import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HangingBranch } from "./HangingBranch";
import { HangingLeaves } from "./HangingLeaves";

type Args = { cards: number };

const meta = {
  title: "Animation/HangingBranch",
  tags: ["autodocs"],
  argTypes: { cards: { control: { type: "range", min: 1, max: 3, step: 1 } } },
  args: { cards: 3 },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Гілка однією лінією, на якій «висять» картки. Торкається верху кожного елемента з `data-hang` у своєму `relative` батькові, у точці дотику два листочки (`HangingLeaves`). Кожна частина домальовується один раз при скролі; зі «Зменшити рух» гілку видно одразу.",
      },
    },
  },
  render: ({ cards }) => (
    <section className="relative bg-canvas px-6 py-section">
      <HangingBranch key={cards} />
      <div className="mx-auto grid max-w-page gap-x-6 gap-y-section sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: cards }, (_, i) => (
          <div key={i} data-hang="" className={`relative ${i === 1 ? "lg:mt-offset" : ""}`}>
            <HangingLeaves />
            <div className="aspect-cover rounded-card bg-surface" />
          </div>
        ))}
      </div>
    </section>
  ),
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
