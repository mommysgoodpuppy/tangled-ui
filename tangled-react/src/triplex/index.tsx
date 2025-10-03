import type { ReactNode } from "react";

// Triplex renders components in isolation, so pull in the precompiled CSS bundle.
// Run `npm run build:css` beforehand to ensure `dist/tangled.css` exists.
import "../../dist/tangled.css";

import { AppShell as AppShellComponent } from "../components/AppShell";
import { BrandMark as BrandMarkComponent } from "../components/BrandMark";
import { Button as ButtonComponent } from "../components/Button";
import { Footer as FooterComponent } from "../components/Footer";
import { Icon as IconComponent, type IconName } from "../components/Icon";
import { NotificationBell as NotificationBellComponent } from "../components/NotificationBell";
import {
  NotificationItem as NotificationItemComponent,
  NotificationList as NotificationListComponent,
} from "../components/NotificationItem";
import { Pagination as PaginationComponent } from "../components/Pagination";
import { RepoCard as RepoCardComponent } from "../components/RepoCard";
import { Topbar as TopbarComponent } from "../components/Topbar";

const sampleUser = {
  displayName: "@tangled.org",
  avatarUrl: "https://avatar.tangled.sh/u/example",
};

const sampleNotifications = [
  {
    href: "#notification-1",
    actorAvatarUrl: "https://avatar.tangled.sh/u/example",
    iconName: "star" as IconName,
    read: false,
    headline: (
      <>
        <span className="font-semibold text-black dark:text-white">mona.lisa</span>
        <span className="text-gray-500 dark:text-gray-300"> starred </span>
        <span className="text-black dark:text-white">tangled.org/core</span>
      </>
    ),
  },
  {
    href: "#notification-2",
    actorAvatarUrl: "https://avatar.tangled.sh/u/example",
    iconName: "git-pull-request" as IconName,
    read: true,
    headline: (
      <>
        <span className="font-semibold text-black dark:text-white">octo</span>
        <span className="text-gray-500 dark:text-gray-300"> opened a pull request</span>
      </>
    ),
    summary: "#128 Add federation support to repo cards",
  },
];

const frameClasses = "min-h-[320px] bg-slate-100 dark:bg-gray-900 flex items-center justify-center p-8";

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className={frameClasses}>
      <div className="w-full max-w-4xl space-y-6">{children}</div>
    </div>
  );
}

export function Button() {
  return (
    <Frame>
      <div className="flex flex-wrap items-center gap-4">
        <ButtonComponent>button</ButtonComponent>
        <ButtonComponent variant="create">create</ButtonComponent>
        <ButtonComponent disabled>disabled</ButtonComponent>
      </div>
    </Frame>
  );
}

export function BrandMark() {
  return (
    <Frame>
      <div className="flex justify-center">
        <BrandMarkComponent />
      </div>
    </Frame>
  );
}

export function Icon() {
  const icons: IconName[] = [
    "arrow-right",
    "bell",
    "bell-off",
    "book-marked",
    "book-open",
    "circle-dot",
    "code",
    "file-text",
    "git-fork",
    "git-pull-request",
    "hash",
    "mail",
    "message-circle",
    "paintbrush",
    "plus",
    "settings",
    "shield",
    "shield-check",
    "star",
  ];

  return (
    <Frame>
      <div className="grid grid-cols-4 gap-4 text-center text-sm text-gray-600 dark:text-gray-300">
        {icons.map((name) => (
          <div key={name} className="flex flex-col items-center gap-2">
            <div className="rounded-full bg-white dark:bg-gray-800 shadow p-4">
              <IconComponent name={name} className="w-6 h-6" />
            </div>
            <span>{name}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function NotificationBell() {
  return (
    <Frame>
      <div className="flex justify-center">
        <NotificationBellComponent href="#notifications" count={2} />
      </div>
    </Frame>
  );
}

export function NotificationItem() {
  return (
    <Frame>
      <NotificationItemComponent {...sampleNotifications[0]} />
    </Frame>
  );
}

export function NotificationList() {
  return (
    <Frame>
      <NotificationListComponent items={sampleNotifications} />
    </Frame>
  );
}

export function RepoCard() {
  return (
    <Frame>
      <div className="grid gap-4 md:grid-cols-2">
        <RepoCardComponent
          owner="tangled.org"
          name="core"
          href="#repo/core"
          description="Source of truth for the Tangled core services."
          stats={{ language: "Go", languageColor: "#00ADD8", stars: 420, openIssues: 12, openPulls: 3 }}
        />
        <RepoCardComponent
          owner="tangled.org"
          name="app"
          href="#repo/app"
          description="HTMX + Go powered app shell."
          isFork
          stats={{ language: "Go", stars: 128, openIssues: 4, openPulls: 1 }}
        />
      </div>
    </Frame>
  );
}

export function Pagination() {
  return (
    <Frame>
      <PaginationComponent
        previous={{ href: "#previous", label: "previous" }}
        next={{ href: "#next", label: "next" }}
      />
    </Frame>
  );
}

export function Topbar() {
  return (
    <Frame>
      <TopbarComponent
        loggedInUser={sampleUser}
        notificationCount={sampleNotifications.filter((n) => !n.read).length}
      />
    </Frame>
  );
}

export function Footer() {
  return (
    <Frame>
      <FooterComponent />
    </Frame>
  );
}

export function AppShell() {
  return (
    <AppShellComponent
      topbar={
        <TopbarComponent
          loggedInUser={sampleUser}
          notificationCount={sampleNotifications.filter((n) => !n.read).length}
        />
      }
      footer={<FooterComponent />}
      afterContent={<NotificationListComponent items={sampleNotifications} />}
    >
      <div className="flex flex-col gap-4">
        <header className="px-6 py-4">
          <div className="flex items-center justify-between">
            <p className="text-xl font-bold dark:text-white">Overview</p>
            <ButtonComponent variant="create" as="a" href="#new">
              new
            </ButtonComponent>
          </div>
        </header>
        <RepoCardComponent
          owner="tangled.org"
          name="core"
          href="#repo/core"
          description="Source of truth for the Tangled core services."
          stats={{ language: "Go", languageColor: "#00ADD8", stars: 420, openIssues: 12, openPulls: 3 }}
        />
      </div>
    </AppShellComponent>
  );
}
