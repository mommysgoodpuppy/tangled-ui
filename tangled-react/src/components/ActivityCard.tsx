import { clsx } from "clsx";
import type { ReactNode } from "react";

import { Card } from "./Card";
import { Icon, type IconName } from "./Icon";

export interface ActivityEntry {
  icon: IconName;
  label: ReactNode;
  meta?: ReactNode;
}

export interface ActivityCardProps {
  title: ReactNode;
  entries: ActivityEntry[];
  className?: string;
}

export function ActivityCard({ title, entries, className }: ActivityCardProps) {
  return (
    <Card
      className={clsx(
        "flex flex-col gap-3 bg-white px-6 py-4 dark:bg-gray-800",
        className,
      )}
    >
      <p className="text-sm font-mono text-gray-500 dark:text-gray-400">{title}</p>

      <div className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-300">
        {entries.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <Icon name={entry.icon} className="h-4 w-4" />
            <span>{entry.label}</span>
            {entry.meta && (
              <span className="text-gray-500 dark:text-gray-400">{entry.meta}</span>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
