import { clsx } from "clsx";
import type { ReactNode } from "react";

import { ProfileTabs, type ProfileTabItem } from "./ProfileTabs";

export interface ProfileLayoutProps {
  tabs: ProfileTabItem[];
  activeTab: string;
  sidebar: ReactNode;
  children: ReactNode;
  className?: string;
  /** When false, hides the sidebar on small screens */
  showSidebarOnMobile?: boolean;
}

export function ProfileLayout({
  tabs,
  activeTab,
  sidebar,
  children,
  className,
  showSidebarOnMobile = false,
}: ProfileLayoutProps) {
  const sidebarClasses = clsx(
    "order-1",
    showSidebarOnMobile
      ? "col-span-1 sm:col-span-3"
      : "hidden sm:block sm:col-span-3",
  );

  return (
    <div className={clsx("flex w-full flex-col gap-0", className)}>
      <ProfileTabs tabs={tabs} activeTab={activeTab} />

      <section className="bg-white dark:bg-gray-800 px-2 py-6 md:p-6 rounded w-full dark:text-white drop-shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-11 gap-4">
          <div className={sidebarClasses}>
            <div className="flex flex-col gap-4">{sidebar}</div>
          </div>

          {children}
        </div>
      </section>
    </div>
  );
}
