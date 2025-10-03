import { clsx } from "clsx";
import { Icon } from "./Icon";

export interface NotificationBellProps {
  href?: string;
  count?: number;
  className?: string;
}

export function NotificationBell({ href = "/notifications", count, className }: NotificationBellProps) {
  return (
    <div className={clsx("relative", className)}>
      <a href={href} className="text-gray-500 dark:text-gray-400 flex gap-1 items-end group">
        <Icon name="bell" className="w-5 h-5" />
        {typeof count === "number" && (
          <span className="text-xs leading-none text-gray-500 dark:text-gray-300 group-hover:text-gray-700">
            {count}
          </span>
        )}
      </a>
    </div>
  );
}
