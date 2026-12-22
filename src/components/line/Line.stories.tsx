import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Line } from "./Line";

const meta = {
  title: "Components/Line",
  component: Line,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Декоративний розділювач (`line`). Усередині `ScrollReveal` малюється зліва направо." } },
  },
} satisfies Meta<typeof Line>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
