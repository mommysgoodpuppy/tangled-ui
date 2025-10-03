import type { ReactNode } from "react";
import { clsx } from "clsx";

export interface AppShellProps {
  topbar?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  afterContent?: ReactNode;
  className?: string;
}

export function AppShell({ topbar, footer, children, afterContent, className }: AppShellProps) {
  return (
    <div
      className={clsx(
        "min-h-screen grid grid-cols-1 grid-rows-[min-content_auto_min-content] gap-4 bg-slate-100 dark:bg-gray-900 dark:text-white transition-colors duration-200",
        className,
      )}
      style={{ gridTemplateColumns: "minmax(1rem, 1fr) minmax(auto, 1024px) minmax(1rem, 1fr)" }}
    >
      {topbar}
      <div className="px-1 col-span-full md:col-span-1 md:col-start-2 flex flex-col gap-4">
        <main className="col-span-1 md:col-span-8">{children}</main>
        {afterContent && <main className="col-span-1 md:col-span-8">{afterContent}</main>}
      </div>
      {footer}
    </div>
  );
}
