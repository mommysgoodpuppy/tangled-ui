import type { ComponentPropsWithoutRef, ElementType } from "react";
import { clsx } from "clsx";

type ButtonVariants = "default" | "create";

const variantClassMap: Record<ButtonVariants, string> = {
  default: "btn",
  create: "btn-create",
};

export type ButtonProps<T extends ElementType = "button"> = {
  as?: T;
  variant?: ButtonVariants;
} & ComponentPropsWithoutRef<T>;

export function Button<T extends ElementType = "button">({
  as,
  variant = "default",
  className,
  ...props
}: ButtonProps<T>) {
  const Component = (as ?? "button") as ElementType;
  const variantClass = variantClassMap[variant] ?? variantClassMap.default;

  return <Component className={clsx(variantClass, className)} {...props} />;
}
