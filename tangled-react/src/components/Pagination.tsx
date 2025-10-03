import { clsx } from "clsx";
import { Icon } from "./Icon";

export interface PaginationLink {
  href: string;
  label: string;
}

export interface PaginationProps {
  previous?: PaginationLink;
  next?: PaginationLink;
  className?: string;
}

export function Pagination({ previous, next, className }: PaginationProps) {
  return (
    <div className={clsx("flex justify-end mt-4 gap-2", className)}>
      {previous ? (
        <a
          className="btn flex items-center gap-2 no-underline hover:no-underline dark:text-white dark:hover:bg-gray-700"
          href={previous.href}
        >
          <Icon name="arrow-right" className="w-4 h-4 rotate-180" />
          {previous.label}
        </a>
      ) : (
        <div />
      )}

      {next && (
        <a
          className="btn flex items-center gap-2 no-underline hover:no-underline dark:text-white dark:hover:bg-gray-700"
          href={next.href}
        >
          {next.label}
          <Icon name="arrow-right" className="w-4 h-4" />
        </a>
      )}
    </div>
  );
}
