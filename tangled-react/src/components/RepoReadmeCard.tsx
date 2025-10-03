import { clsx } from "clsx";
import type { ReactNode } from "react";

import { Icon } from "./Icon";
import { LargeCard } from "./LargeCard";

export interface RepoReadmeCardProps {
  readmeFileName?: string;
  /**
   * When `raw` is false this string is treated as pre-rendered HTML.
   * When `raw` is true it is rendered inside a `<pre>` block.
   */
  content: string;
  raw?: boolean;
  className?: string;
  footerSlot?: ReactNode;
}

export function RepoReadmeCard({
  readmeFileName,
  content,
  raw = false,
  className,
  footerSlot,
}: RepoReadmeCardProps) {
  return (
    <LargeCard
      as="div"
      padded={false}
      className={clsx("mt-4 overflow-hidden", className)}
    >
      {readmeFileName && (
        <div className="flex items-center gap-2 border-b border-gray-200 px-4 py-2 dark:border-gray-600">
          <Icon name="file-text" className="h-4 w-4 text-gray-600 dark:text-gray-400" />
          <span className="font-mono text-sm text-gray-800 dark:text-gray-200">
            {readmeFileName}
          </span>
        </div>
      )}

      <section
        className={clsx(
          "overflow-auto px-6 pb-6",
          !raw &&
            "prose dark:prose-invert dark:[&_pre]:border dark:[&_pre]:border-gray-700 dark:[&_pre]:bg-gray-900 dark:[&_pre]:text-white",
        )}
      >
        {raw ? (
          <article>
            <pre className="overflow-x-auto whitespace-pre dark:bg-gray-800 dark:text-white">
              {content}
            </pre>
          </article>
        ) : (
          <article dangerouslySetInnerHTML={{ __html: content }} />
        )}
      </section>

      {footerSlot}
    </LargeCard>
  );
}
