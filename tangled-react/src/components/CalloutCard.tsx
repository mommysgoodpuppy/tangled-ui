import { clsx } from "clsx";

import type { ReactNode } from "react";

import { Icon } from "./Icon";

export interface CalloutCardProps {
  href: string;
  month: string;
  description: ReactNode;
  ctaLabel: ReactNode;
  headline?: ReactNode;
  className?: string;
}

export function CalloutCard({
  href,
  month,
  description,
  ctaLabel,
  headline,
  className,
}: CalloutCardProps) {
  return (
    <a
      href={href}
      className={clsx("block no-underline hover:no-underline", className)}
    >
      <div className="flex items-center gap-4 rounded border border-purple-400 bg-purple-200 px-6 py-4 text-purple-900 drop-shadow-sm transition-colors dark:border-purple-500 dark:bg-purple-900/40 dark:text-purple-50">
        <div className="flex flex-1 flex-col gap-2">
          <span className="text-sm font-medium uppercase tracking-wide text-purple-900 opacity-70 dark:text-purple-100 dark:opacity-70">
            {month}
          </span>
          {headline && (
            <p className="text-lg font-semibold text-purple-900 dark:text-purple-50">
              {headline}
            </p>
          )}
          <p className="text-sm leading-relaxed text-purple-900/90 dark:text-purple-100/90">
            {description}
          </p>
          <span className="mt-1 flex items-center gap-2 text-sm font-medium text-purple-900 opacity-70 dark:text-purple-100 dark:opacity-70">
            {ctaLabel}
            <Icon name="arrow-right" className="h-4 w-4" />
          </span>
        </div>
      </div>
    </a>
  );
}
