import { clsx } from "clsx";
import type { ReactNode } from "react";

export interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-sm border border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-800",
        className,
      )}
    >
      {children}
    </div>
  );
}
