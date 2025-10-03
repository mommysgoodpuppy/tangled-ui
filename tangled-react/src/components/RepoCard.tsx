import { clsx } from "clsx";
import type { ReactNode } from "react";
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
    <div className={clsx("py-4 px-6 gap-1 flex flex-col drop-shadow-sm rounded bg-white dark:bg-gray-800 min-h-32", className)}>
      <div className="font-medium dark:text-white flex items-center justify-between gap-4">
        <div className="flex items-center min-w-0 flex-1 mr-2 gap-1.5">
          <Icon name={isFork ? "git-fork" : "book-marked"} className="w-4 h-4 shrink-0" />
          {href ? (
            <a href={href} className="truncate min-w-0 text-blue-600 dark:text-blue-300">
              {fullName}
            </a>
          ) : (
            <span className="truncate min-w-0">{fullName}</span>
          )}
        </div>
        {starSlot && <div className="shrink-0">{starSlot}</div>}
      </div>

      {description && (
        <div className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">{description}</div>
      )}

      {stats && <RepoStatsRow stats={stats} />}
    </div>
  );
}

function RepoStatsRow({ stats }: { stats: RepoStats }) {
  return (
    <div className="text-gray-400 text-sm font-mono inline-flex gap-4 mt-auto">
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
          <Icon name="star" className="w-3 h-3" />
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
