import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button } from "@undercover-ui/button";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    docs: {
      description: {
        component: 'A native button. Defaults to type="button" so it does not submit forms accidentally. Accepts native button props and a React 19 ref. Import from @undercover-ui/button or @undercover/ui.',
      },
    },
  },
  args: { children: "Continue", disabled: false, onClick: fn() },
  argTypes: {
    children: { control: "text" },
    disabled: { control: "boolean" },
    type: { control: "select", options: ["button", "submit", "reset"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Submit: Story = { args: { type: "submit", children: "Submit quote" } };
