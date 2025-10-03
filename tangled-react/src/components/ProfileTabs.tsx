import { clsx } from "clsx";

import { Icon, type IconName } from "./Icon";

export interface ProfileTabItem {
  /** Label shown to the user (e.g. "overview") */
  label: string;
  /** Unique identifier for the tab (used to match the active tab) */
  value: string;
  /** Optional icon rendered to the left of the label */
  icon?: IconName;
  /** Optional badge/meta string displayed next to the label */
  meta?: string | number;
  /** Destination for the tab link. Defaults to `?tab=value`. */
  href?: string;
}

export interface ProfileTabsProps {
  tabs: ProfileTabItem[];
  activeTab: string;
  className?: string;
}

export function ProfileTabs({ tabs, activeTab, className }: ProfileTabsProps) {
  return (
    <nav
      className={clsx(
        "mb-[-1px] w-full overflow-x-auto overflow-y-hidden pl-4",
        className,
      )}
    >
      <div className="flex">
        {tabs.map((tab) => {
          const href = tab.href ?? `?tab=${encodeURIComponent(tab.value)}`;
          const isActive = activeTab === tab.value;

          return (
            <a
              key={tab.value}
              href={href}
              className="relative -mr-px group no-underline hover:no-underline"
            >
              <div
                className={clsx(
                  "relative mr-1 min-w-[80px] rounded-t px-4 py-1 text-center text-sm",
                  "whitespace-nowrap text-black transition-colors dark:text-white",
                  isActive
                    ? "-mb-px border border-gray-200 border-b-white bg-white dark:border-gray-700 dark:border-b-gray-800 dark:bg-gray-800"
                    : "border border-transparent group-hover:bg-gray-100/25 group-hover:dark:bg-gray-700/25",
                )}
              >
                <span className="flex items-center justify-center gap-2">
                  {tab.icon && <Icon name={tab.icon} className="h-4 w-4" />}
                  <span>{tab.label}</span>
                  {tab.meta !== undefined && tab.meta !== "" && (
                    <span className="ml-1 rounded bg-gray-200 px-1 text-sm dark:bg-gray-700">
                      {tab.meta}
                    </span>
                  )}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
