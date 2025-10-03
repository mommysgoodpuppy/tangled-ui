import { clsx } from "clsx";
import type { ReactNode } from "react";
import { BrandMark } from "./BrandMark";
import { Button } from "./Button";
import { Icon, type IconName } from "./Icon";
import { NotificationBell } from "./NotificationBell";

export interface TopbarLink {
  label: string;
  href: string;
  icon?: IconName;
  tone?: "default" | "danger";
}

export interface TopbarProps {
  brandHref?: string;
  brandLabel?: string;
  badgeText?: string;
  className?: string;
  newLinks?: TopbarLink[];
  dropdownLinks?: TopbarLink[];
  notificationCount?: number;
  notificationsHref?: string;
  loggedInUser?: {
    displayName: string;
    avatarUrl: string;
    profileHref?: string;
  } | null;
  loginHref?: string;
  signupHref?: string;
  upgradeBanner?: ReactNode;
  rightSlot?: ReactNode;
}

export function Topbar({
  brandHref = "/",
  brandLabel = "tangled",
  badgeText = "alpha",
  className,
  newLinks = [
    { label: "new repository", href: "/repo/new", icon: "book-marked" },
    { label: "new string", href: "/strings/new", icon: "code" },
  ],
  dropdownLinks = [
    { label: "profile", href: "/profile" },
    { label: "repositories", href: "/repositories" },
    { label: "strings", href: "/strings" },
    { label: "knots", href: "/knots" },
    { label: "spindles", href: "/spindles" },
    { label: "settings", href: "/settings" },
    { label: "logout", href: "#", tone: "danger" },
  ],
  notificationCount,
  notificationsHref = "/notifications",
  loggedInUser,
  loginHref = "/login",
  signupHref = "/signup",
  upgradeBanner,
  rightSlot,
}: TopbarProps) {
  return (
    <header className={clsx("px-1 col-span-full md:col-span-1 md:col-start-2", className)}>
      {upgradeBanner && <div className="mb-2">{upgradeBanner}</div>}
      <nav className="space-x-4 px-6 py-2 rounded-b bg-white dark:bg-gray-800 dark:text-white drop-shadow-sm">
        <div className="flex justify-between p-0 items-center">
          <div className="flex items-center gap-2" id="left-items">
            <a
              href={brandHref}
              className="text-2xl no-underline hover:no-underline flex items-center gap-2"
            >
              <BrandMark
                label={brandLabel}
                badge={badgeText}
                hideTextOnMobile
                className="flex items-center gap-2"
              />
            </a>
          </div>

          <div id="right-items" className="flex items-center gap-4">
            {rightSlot}
            {loggedInUser ? (
              <>
                <NewDropdown links={newLinks} />
                <NotificationBell href={notificationsHref} count={notificationCount} />
                <UserDropdown user={loggedInUser} links={dropdownLinks} />
              </>
            ) : (
              <div className="flex items-center gap-2">
                <a href={loginHref}>login</a>
                <span className="text-gray-500 dark:text-gray-400">or</span>
                <Button as="a" href={signupHref} variant="create" className="py-0 hover:no-underline hover:text-white flex items-center gap-2">
                  join now
                  <Icon name="arrow-right" className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

interface NewDropdownProps {
  links: TopbarLink[];
}

function NewDropdown({ links }: NewDropdownProps) {
  return (
    <details className="relative inline-block text-left nav-dropdown">
      <summary className="btn-create py-0 cursor-pointer list-none flex items-center gap-2">
        <Icon name="plus" className="w-4 h-4" />
        <span className="hidden md:inline">new</span>
      </summary>
      <div className="absolute flex flex-col right-0 mt-4 p-4 rounded w-48 bg-white dark:bg-gray-800 dark:text-white border border-gray-200 dark:border-gray-700 gap-2">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="flex items-center gap-2">
            {link.icon && <Icon name={link.icon} className="w-4 h-4" />}
            {link.label}
          </a>
        ))}
      </div>
    </details>
  );
}

interface UserDropdownProps {
  user: NonNullable<TopbarProps["loggedInUser"]>;
  links: TopbarLink[];
}

function UserDropdown({ user, links }: UserDropdownProps) {
  return (
    <details className="relative inline-block text-left nav-dropdown">
      <summary className="cursor-pointer list-none flex items-center gap-1">
        <img
          src={user.avatarUrl}
          alt=""
          className="rounded-full h-6 w-6 border border-gray-300 dark:border-gray-700"
        />
        <span className="hidden md:inline truncate max-w-[180px]">{user.displayName}</span>
      </summary>
      <div className="absolute flex flex-col right-0 mt-4 p-4 rounded w-48 bg-white dark:bg-gray-800 dark:text-white border border-gray-200 dark:border-gray-700 gap-2">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={clsx("flex items-center gap-2", link.tone === "danger" && "text-red-400 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300")}
          >
            {link.icon && <Icon name={link.icon} className="w-4 h-4" />}
            {link.label}
          </a>
        ))}
      </div>
    </details>
  );
}
