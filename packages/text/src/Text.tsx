import type { ComponentPropsWithRef } from "react";

export type TextProps = ComponentPropsWithRef<"span">;

export function Text(props: TextProps) {
  return <span {...props} />;
}
