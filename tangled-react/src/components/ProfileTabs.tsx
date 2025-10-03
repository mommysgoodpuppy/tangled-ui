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
        "w-full pl-4 overflow-x-auto overflow-y-hidden mb-[-1px]",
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
                  "px-4 py-1 mr-1 min-w-[80px] text-center rounded-t text-sm border border-transparent",
                  "text-black dark:text-white whitespace-nowrap transition-colors",
                  isActive
                    ? "-mb-px bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 border-b-white dark:border-b-gray-800"
                    : "group-hover:bg-gray-100/25 group-hover:dark:bg-gray-700/25",
                )}
              >
                <span className="flex items-center justify-center gap-2">
                  {tab.icon && <Icon name={tab.icon} className="w-4 h-4" />}
                  <span className="capitalize">{tab.label}</span>
                  {tab.meta !== undefined && tab.meta !== "" && (
                    <span className="bg-gray-200 dark:bg-gray-700 rounded px-1 text-xs">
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
