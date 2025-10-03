import { clsx } from "clsx";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

export type LargeCardProps<T extends ElementType = "section"> = {
  as?: T;
  className?: string;
  children: ReactNode;
  padded?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children" | "padded">;

export function LargeCard<T extends ElementType = "section">({
  as,
  className,
  children,
  padded = true,
  ...rest
}: LargeCardProps<T>) {
  const Component = (as ?? "section") as ElementType;

  return (
    <Component
      className={clsx(
        "w-full rounded bg-white drop-shadow-sm dark:bg-gray-800 dark:text-white",
        padded && "px-2 py-6 md:p-6",
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
