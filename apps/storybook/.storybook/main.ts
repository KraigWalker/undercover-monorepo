import { fileURLToPath } from "node:url";
import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  typescript: {
    // TypeScript 7.0 has no compiler API for Storybook's docgen server.
    docgenSpecifier: "typescript-docgen",
  },
  async viteFinal(config) {
    const { mergeConfig } = await import("vite");
    return mergeConfig(config, {
      resolve: {
        alias: {
          "@undercover/ui": fileURLToPath(new URL("../../../packages/ui/src/index.ts", import.meta.url)),
          "@undercover-ui/button": fileURLToPath(new URL("../../../packages/button/src/index.ts", import.meta.url)),
          "@undercover-ui/text": fileURLToPath(new URL("../../../packages/text/src/index.ts", import.meta.url)),
        },
        dedupe: ["react", "react-dom"],
      },
    });
  },
});
