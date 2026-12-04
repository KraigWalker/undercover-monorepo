import type { ComponentPropsWithRef } from "react";

export type ButtonProps = ComponentPropsWithRef<"button">;

export function Button({ type = "button", ...props }: ButtonProps) {
  return <button type={type} {...props} />;
}
