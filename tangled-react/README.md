# @tangled/react

React component primitives that reproduce Tangled&apos;s HTMX + Go interface using Tailwind classes. The components focus on matching the existing look; only minimal interactivity is provided.

## Installation

```bash
npm install @tangled/react react@19.0.0-rc react-dom@19.0.0-rc
```

Import the bundled styles once near your application root:

```tsx
import "@tangled/react/styles.css";
```

## Quick Start

```tsx
import {
  AppShell,
  Topbar,
  Footer,
  NotificationList,
  RepoCard,
} from "@tangled/react";

export function Example() {
  return (
    <AppShell
      topbar={
        <Topbar
          loggedInUser={{
            displayName: "@tangled.org",
            avatarUrl: "https://avatar.tangled.sh/u/example",
          }}
          notificationCount={2}
        />
      }
      footer={<Footer />}
    >
      <section className="flex flex-col gap-4">
        <RepoCard
          owner="tangled.org"
          name="core"
          href="/tangled.org/core"
          description="Source of truth for the Tangled core services."
          stats={{ language: "Go", languageColor: "#00ADD8", stars: 42, openIssues: 3, openPulls: 1 }}
        />
        <NotificationList
          items={[
            {
              href: "/notifications/1",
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
          ]}
        />
      </section>
    </AppShell>
  );
}
```

## Components

- `AppShell` reproduces the three-column layout from `layouts/base.html`.
- `Topbar` mirrors `layouts/fragments/topbar.html` and supports both logged-in and logged-out states.
- `Footer` matches `layouts/fragments/footer.html` with configurable link groups.
- `Button` provides the `.btn` and `.btn-create` styles from `input.css`.
- `NotificationBell`, `NotificationItem`, and `NotificationList` render the notification UI.
- `RepoCard` copies the repository card used on profiles.

All components are typed and accept slots for extending functionality while preserving Tangled&apos;s look-and-feel.
