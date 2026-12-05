import type { Preview } from "@storybook/react-vite";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    controls: { expanded: true },
    options: {
      storySort: { order: ["Getting started", "Components", "Composition"] },
    },
    a11y: { test: "todo" },
  },
};

export default preview;
