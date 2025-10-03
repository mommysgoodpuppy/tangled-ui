import type { ReactNode } from "react";

// Triplex renders components in isolation, so pull in the precompiled CSS bundle.
// Run `npm run build:css` beforehand to ensure `dist/tangled.css` exists.
import "../../dist/tangled.css";

import { AppShell as AppShellComponent } from "../components/AppShell";
import { BrandMark as BrandMarkComponent } from "../components/BrandMark";
import { Button as ButtonComponent } from "../components/Button";
import { FollowButton as FollowButtonComponent } from "../components/FollowButton";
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
import { ProfileCard as ProfileCardComponent } from "../components/ProfileCard";
import { Punchcard as PunchcardComponent } from "../components/Punchcard";
import { ProfileLayout as ProfileLayoutComponent } from "../components/ProfileLayout";
import type { ProfileTabItem } from "../components/ProfileTabs";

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

const profileTabs: ProfileTabItem[] = [
  { label: "overview", value: "overview", icon: "book-open" },
  { label: "repos", value: "repos", icon: "book-marked", meta: 12 },
  { label: "stars", value: "starred", icon: "star", meta: 67 },
  { label: "followers", value: "followers", icon: "users", meta: 143 },
  { label: "following", value: "following", icon: "users", meta: 98 },
];

const samplePunches = Array.from({ length: 28 }, (_, index) => ({
  date: new Date(Date.now() - index * 24 * 60 * 60 * 1000).toISOString(),
  count: Math.max(0, Math.round(Math.sin(index / 3) * 6 + 6)),
})).reverse();

const sampleProfileStats = [
  { label: "repos", value: 24 },
  { label: "issues", value: 58 },
  { label: "pulls", value: 17 },
];

const sampleProfileLinks = [
  { href: "https://tangled.org", label: "tangled.org" },
  { href: "https://github.com/tangled", label: "github.com/tangled" },
];

const samplePinnedRepos = [
  {
    owner: "tangled.org",
    name: "core",
    href: "/tangled.org/core",
    description: "Source of truth for the Tangled core services.",
    stats: {
      language: "Go",
      languageColor: "#00ADD8",
      stars: 420,
      openIssues: 12,
      openPulls: 3,
    },
  },
  {
    owner: "tangled.org",
    name: "ui",
    href: "/tangled.org/ui",
    description: "Shared frontend components for the Tangled apps.",
    stats: {
      language: "TypeScript",
      languageColor: "#3178C6",
      stars: 128,
      openIssues: 4,
      openPulls: 1,
    },
  },
];

const sampleActivity = [
  {
    title: "this month",
    entries: [
      {
        icon: "book-plus" as IconName,
        label: "Created 2 repositories",
        meta: "tangled.org/docs",
      },
      {
        icon: "git-pull-request" as IconName,
        label: "Opened 3 pull requests",
        meta: "core, ui, api",
      },
    ],
  },
  {
    title: "1 month ago",
    entries: [
      {
        icon: "circle-dot" as IconName,
        label: "Filed 1 issue",
        meta: "tangled.org/core#128",
      },
    ],
  },
];

type FrameVariant = "square" | "fluid";

const frameBackdropClasses =
  "flex min-h-screen w-full items-center justify-center bg-slate-100 dark:bg-gray-900 p-6";
const frameSquareClasses =
  "flex aspect-square w-[50vmin] min-w-[280px] max-w-[720px] flex-col items-center justify-center rounded-2xl bg-white/80 p-6 shadow-xl ring-1 ring-black/5 backdrop-blur-sm dark:bg-gray-900/70 dark:ring-white/10";
const frameFluidClasses =
  "flex w-[min(90vw,1100px)] flex-col gap-6 rounded-2xl bg-white/80 p-8 shadow-xl ring-1 ring-black/5 backdrop-blur-sm dark:bg-gray-900/70 dark:ring-white/10";
function Frame({
  children,
  variant = "square",
}: {
  children: ReactNode;
  variant?: FrameVariant;
}) {
  const wrapperClass = variant === "square" ? frameSquareClasses : frameFluidClasses;
  const contentClass =
    variant === "square"
      ? "flex h-full w-full items-center justify-center overflow-auto"
      : "flex h-full w-full justify-start overflow-auto";

  return (
    <div className={frameBackdropClasses}>
      <div className={wrapperClass}>
        <div className={contentClass}>{children}</div>
      </div>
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

export function FollowButtonPreview() {
  return (
    <Frame>
      <div className="flex flex-col gap-4">
        <FollowButtonComponent isFollowing={false} />
        <FollowButtonComponent isFollowing isLoading />
      </div>
    </Frame>
  );
}

export function ProfileCardPreview() {
  return (
    <Frame variant="fluid">
      <div className="max-w-xl">
        <ProfileCardComponent
          displayName="@tangled.org"
          handle="tangled.org"
          avatarUrl="https://avatar.tangled.sh/u/example"
          rssUrl="/tangled.org/feed.atom"
          description="Building a federated, fully open platform for social coding."
          location="Helsinki, Finland"
          blueskyUrl="https://bsky.app/profile/tangled.org"
          links={sampleProfileLinks}
          stats={sampleProfileStats}
          followerCount="12.4k"
          followingCount="256"
          isFollowing
        />
      </div>
    </Frame>
  );
}

export function ProfileOverview() {
  return (
    <Frame variant="fluid">
      <ProfileLayoutComponent
        tabs={profileTabs}
        activeTab="overview"
        showSidebarOnMobile
        sidebar={
          <>
            <ProfileCardComponent
              displayName="@tangled.org"
              handle="tangled.org"
              avatarUrl="https://avatar.tangled.sh/u/example"
              rssUrl="/tangled.org/feed.atom"
              description="Building a federated, fully open platform for social coding."
              location="Helsinki, Finland"
              blueskyUrl="https://bsky.app/profile/tangled.org"
              links={sampleProfileLinks}
              stats={sampleProfileStats}
              followerCount="12.4k"
              followingCount="256"
              isFollowing
            />
            <PunchcardComponent totalCommits={1842} punches={samplePunches} />
          </>
        }
      >
        <div className="md:col-span-4 order-2 md:order-2">
          <div className="grid grid-cols-1 gap-4">
            <p className="text-sm font-bold px-2 pb-2 dark:text-white">
              PINNED REPOS
            </p>
            {samplePinnedRepos.map((repo) => (
              <RepoCardComponent key={repo.name} {...repo} />
            ))}
          </div>
        </div>

        <div className="md:col-span-4 order-3 md:order-3">
          <p className="text-sm font-bold px-2 pb-2 dark:text-white">ACTIVITY</p>
          <div className="flex flex-col gap-4">
            {sampleActivity.map((month) => (
              <div
                key={month.title}
                className="border border-gray-200 dark:border-gray-700 rounded-sm py-4 px-6"
              >
                <p className="text-sm font-mono mb-2 text-gray-500 dark:text-gray-400">
                  {month.title}
                </p>
                <div className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-300">
                  {month.entries.map((entry, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <IconComponent name={entry.icon} className="w-4 h-4" />
                      <span>{entry.label}</span>
                      {entry.meta && (
                        <span className="text-gray-500 dark:text-gray-400">
                          {entry.meta}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ProfileLayoutComponent>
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
