import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Line } from "../line/Line";
import { ScrollReveal } from "./ScrollReveal";

const meta = {
  title: "Animation/ScrollReveal",
  component: ScrollReveal,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Поява при скролі: `data-reveal=\"title\"` (по словах), `\"line\"` (зліва направо), `\"item\"` (по черзі), `\"photo\"` (згори вниз), `\"photo-right\"` (проявляється і заїжджає справа); `data-parallax` трохи рухає фото за скролом. Кожен елемент з’являється один раз. Зі «Зменшити рух» усе видно одразу.",
      },
    },
  },
} satisfies Meta<typeof ScrollReveal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    children: (
      <div className="flex flex-col gap-6 py-section">
        <h2 data-reveal="title" className="font-display text-heading text-ink">
          Section title word by word
        </h2>
        <Line />
        {["First row", "Second row", "Third row"].map((row) => (
          <p key={row} data-reveal="item" className="font-body text-body text-ink">
            {row}
          </p>
        ))}
        <div data-reveal="photo" data-parallax="" className="flex aspect-cover w-full items-center justify-center rounded-card bg-surface">
          <span className="font-body text-caption text-ink">Photo</span>
        </div>
      </div>
    ),
  },
};
