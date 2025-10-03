import { clsx } from "clsx";
import type { ReactNode } from "react";
import { Card } from "./Card";
import { Icon } from "./Icon";

export interface RepoStats {
  language?: string;
  languageColor?: string;
  stars?: number;
  openIssues?: number;
  openPulls?: number;
}

export interface RepoCardProps {
  owner?: string;
  name: string;
  href?: string;
  description?: ReactNode;
  isFork?: boolean;
  stats?: RepoStats;
  starSlot?: ReactNode;
  className?: string;
}

export function RepoCard({
  owner,
  name,
  href,
  description,
  isFork,
  stats,
  starSlot,
  className,
}: RepoCardProps) {
  const fullName = owner ? `${owner}/${name}` : name;

  return (
    <Card className={clsx(className)}>
      <div className="flex min-h-32 flex-col gap-1 rounded-sm bg-white py-4 px-6 drop-shadow-sm dark:bg-gray-800">
        <div className="flex items-center justify-between font-medium dark:text-white">
          <div className="mr-2 flex min-w-0 flex-1 items-center">
            <Icon
              name={isFork ? "git-fork" : "book-marked"}
              className="mr-1.5 h-4 w-4 shrink-0"
            />
            {href ? (
              <a href={href} className="truncate min-w-0">
                {fullName}
              </a>
            ) : (
              <span className="truncate min-w-0">{fullName}</span>
            )}
          </div>
          {starSlot && <div className="shrink-0">{starSlot}</div>}
        </div>

        {description && (
          <div className="text-sm text-gray-600 line-clamp-2 dark:text-gray-300">
            {description}
          </div>
        )}

        {stats && <RepoStatsRow stats={stats} />}
      </div>
    </Card>
  );
}

function RepoStatsRow({ stats }: { stats: RepoStats }) {
  return (
    <div className="mt-auto inline-flex gap-4 text-sm font-mono text-gray-400">
      {stats.language && (
        <div className="flex gap-2 items-center text-sm">
          <span
            className="size-2.5 rounded-full"
            style={{ backgroundColor: stats.languageColor ?? "#0ea5e9" }}
          />
          <span>{stats.language}</span>
        </div>
      )}
      {typeof stats.stars === "number" && (
        <div className="flex gap-1 items-center text-sm">
          <Icon name="star" className="h-3 w-3 fill-current" />
          <span>{stats.stars}</span>
        </div>
      )}
      {typeof stats.openIssues === "number" && (
        <div className="flex gap-1 items-center text-sm">
          <Icon name="circle-dot" className="w-3 h-3" />
          <span>{stats.openIssues}</span>
        </div>
      )}
      {typeof stats.openPulls === "number" && (
        <div className="flex gap-1 items-center text-sm">
          <Icon name="git-pull-request" className="w-3 h-3" />
          <span>{stats.openPulls}</span>
        </div>
      )}
    </div>
  );
}
