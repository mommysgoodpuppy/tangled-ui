import type { ReactNode } from "react";
import { clsx } from "clsx";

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
    showSidebarOnMobile ? "md:col-span-3" : "hidden md:block md:col-span-3",
    "order-1",
  );

  return (
    <div className={clsx("flex flex-col gap-4", className)}>
      <ProfileTabs tabs={tabs} activeTab={activeTab} />

      <section className="bg-white dark:bg-gray-800 px-2 py-6 md:p-6 rounded w-full dark:text-white drop-shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-11 gap-4">
          <div className={sidebarClasses}>
            <div className="flex flex-col gap-4">{sidebar}</div>
          </div>

          {children}
        </div>
      </section>
    </div>
  );
}
