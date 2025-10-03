import "@tangled/react/styles.css";

import {
  AppShell,
  Footer,
  NotificationList,
  RepoCard,
  Topbar,
} from "@tangled/react";

const notifications = [
  {
    href: "#notification-1",
    actorAvatarUrl: "https://avatar.tangled.sh/u/example",
    headline: (
      <>
        <span className="text-black dark:text-white">mona.lisa</span>
        <span className="text-gray-500 dark:text-gray-300"> starred </span>
        <span className="text-black dark:text-white">tangled.org/core</span>
      </>
    ),
    read: false,
  },
  {
    href: "#notification-2",
    actorAvatarUrl: "https://avatar.tangled.sh/u/example",
    headline: (
      <>
        <span className="text-black dark:text-white">octo</span>
        <span className="text-gray-500 dark:text-gray-300"> opened an issue</span>
      </>
    ),
    summary: "#42 Fix federation mismatch on profile cards",
    read: true,
  },
];

export default function App() {
  return (
    <AppShell
      topbar={
        <Topbar
          loggedInUser={{
            displayName: "@tangled.org",
            avatarUrl: "https://avatar.tangled.sh/u/example",
          }}
          notificationCount={notifications.filter((n) => !n.read).length}
        />
      }
      footer={<Footer />}
    >
      <section className="flex flex-col gap-4">
        <header className="px-6 py-4">
          <div className="flex items-center justify-between">
            <p className="text-xl font-bold dark:text-white">Notifications</p>
            <a href="/settings/notifications" className="flex items-center gap-2 text-sm">
              settings
            </a>
          </div>
        </header>
        <NotificationList items={notifications} />

        <div className="grid gap-4 md:grid-cols-2">
          <RepoCard
            owner="tangled.org"
            name="core"
            href="/tangled.org/core"
            description="Source of truth for the Tangled core services."
            stats={{ language: "Go", languageColor: "#00ADD8", stars: 420, openIssues: 12, openPulls: 3 }}
          />
          <RepoCard
            owner="tangled.org"
            name="app"
            href="/tangled.org/app"
            description="HTMX + Go powered app shell."
            isFork
            stats={{ language: "Go", stars: 128, openIssues: 4, openPulls: 1 }}
          />
        </div>
      </section>
    </AppShell>
  );
}
