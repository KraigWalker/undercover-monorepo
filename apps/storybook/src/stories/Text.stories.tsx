import type { Meta, StoryObj } from "@storybook/react-vite";
import { Text } from "@undercover-ui/text";

const meta = {
  title: "Components/Text",
  component: Text,
  parameters: {
    docs: {
      description: {
        component: "A native span for inline text. Accepts native span props and a React 19 ref. Import from @undercover-ui/text or @undercover/ui.",
      },
    },
  },
  args: { children: "Cover for a rainy day." },
  argTypes: { children: { control: "text" } },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LongText: Story = {
  args: { children: "Choose the umbrella cover that suits you, whether you're preparing for a passing shower or a week of rain." },
};
