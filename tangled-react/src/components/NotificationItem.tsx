import { clsx } from "clsx";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

export interface NotificationItemProps {
  href: string;
  headline: ReactNode;
  summary?: ReactNode;
  actorAvatarUrl: string;
  iconName?: IconName;
  read?: boolean;
  className?: string;
}

export function NotificationItem({
  href,
  headline,
  summary,
  actorAvatarUrl,
  iconName = "bell",
  read = true,
  className,
}: NotificationItemProps) {
  return (
    <a href={href} className="block no-underline hover:no-underline">
      <div
        className={clsx(
          "w-full mx-auto rounded drop-shadow-sm dark:text-white bg-white dark:bg-gray-800 px-2 md:px-6 py-4 transition-colors flex gap-2 items-center",
          !read && "bg-blue-50 dark:bg-blue-800/20 border border-blue-500 dark:border-sky-800",
          className,
        )}
      >
        <div className="flex-shrink-0 max-h-full w-16 h-16 relative">
          <img className="object-cover rounded-full p-2" src={actorAvatarUrl} alt="" />
          <div className="absolute border-2 border-white dark:border-gray-800 bg-gray-200 dark:bg-gray-700 bottom-1 right-1 rounded-full p-2 flex items-center justify-center z-10">
            <Icon name={iconName} className="w-3 h-3 text-black dark:text-white" />
          </div>
        </div>
        <div className="flex-1 w-full flex flex-col gap-1">
          <span className="text-black dark:text-white w-fit text-sm md:text-base">{headline}</span>
          {summary && <span className="text-sm text-gray-500 dark:text-gray-400">{summary}</span>}
        </div>
      </div>
    </a>
  );
}

export interface NotificationListProps {
  items: NotificationItemProps[];
  emptyState?: ReactNode;
  className?: string;
}

export function NotificationList({ items, emptyState, className }: NotificationListProps) {
  if (!items.length && emptyState) {
    return <div className={className}>{emptyState}</div>;
  }

  if (!items.length) {
    return (
      <div className={clsx("bg-white dark:bg-gray-800 p-6 rounded relative w-full mx-auto drop-shadow-sm dark:text-white", className)}>
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600">
            <Icon name="bell-off" className="w-16 h-16" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No notifications</h3>
          <p className="text-gray-600 dark:text-gray-400">When you receive notifications, they&apos;ll appear here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={clsx("flex flex-col gap-2", className)}>
      {items.map((item) => (
        <NotificationItem key={item.href + String(item.summary)} {...item} />
      ))}
    </div>
  );
}
