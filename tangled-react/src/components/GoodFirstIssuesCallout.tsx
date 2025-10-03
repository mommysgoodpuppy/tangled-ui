import { clsx } from "clsx";

import { Icon } from "./Icon";

export interface GoodFirstIssuesCalloutProps {
  href: string;
  month: string;
  headline: string;
  description: string;
  ctaLabel: string;
  /** Optional label tokens shown as a stacked visual motif on larger screens. */
  labelTokens?: string[];
  className?: string;
}

export function GoodFirstIssuesCallout({
  href,
  month,
  headline,
  description,
  ctaLabel,
  labelTokens = [],
  className,
}: GoodFirstIssuesCalloutProps) {
  return (
    <a
      href={href}
      className={clsx(
        "block no-underline hover:no-underline",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 rounded border border-purple-400 bg-purple-200 px-6 py-4 text-purple-900 drop-shadow-sm transition-colors dark:border-purple-500 dark:bg-purple-900/60 dark:text-purple-100">
        <div className="flex flex-1 flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-purple-600 dark:text-purple-300">
            {month}
          </span>
          <p className="text-lg font-semibold text-purple-700 dark:text-purple-200">
            {headline}
          </p>
          <p className="text-sm text-purple-700 dark:text-purple-200">{description}</p>
          <span className="mt-1 flex items-center gap-2 text-sm font-medium text-purple-700 dark:text-purple-200">
            {ctaLabel}
            <Icon name="arrow-right" className="h-4 w-4" />
          </span>
        </div>

        {labelTokens.length > 0 && (
          <div className="relative hidden h-24 w-32 md:block">
            {labelTokens.map((token, index) => (
              <span
                key={`${token}-${index}`}
                className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-purple-400 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-purple-700 shadow-sm dark:border-purple-500 dark:bg-purple-800 dark:text-purple-100"
                style={{
                  top: `${index * 16}px`,
                  opacity: Math.max(0.3, 1 - index * 0.25),
                }}
              >
                {token}
              </span>
            ))}
          </div>
        )}
      </div>
    </a>
  );
}
