import { clsx } from "clsx";
import type { ReactNode } from "react";

export type CardVariant = "bordered" | "elevated";

const variantClassMap: Record<CardVariant, string> = {
  bordered: "rounded-sm border border-gray-200 dark:border-gray-700",
  elevated: "rounded-sm drop-shadow-sm bg-white dark:bg-gray-800",
};

export interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: CardVariant;
}

export function Card({ children, className, variant = "bordered" }: CardProps) {
  return <div className={clsx(variantClassMap[variant], className)}>{children}</div>;
}
