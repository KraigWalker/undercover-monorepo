import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button, Text } from "@undercover/ui";

const meta = {
  title: "Composition/Continue button",
  component: Button,
  parameters: {
    docs: { description: { component: "Compose components through the @undercover/ui umbrella package." } },
  },
  args: { onClick: fn() },
  render: (args) => <Button {...args}><Text>Continue to your quote</Text></Button>,
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
