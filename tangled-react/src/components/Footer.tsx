import { clsx } from "clsx";
import type { ReactNode } from "react";
import { BrandMark } from "./BrandMark";
import { Icon, type IconName } from "./Icon";

interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterLink {
  label: string;
  href: string;
  icon?: IconName;
  external?: boolean;
}

export interface FooterProps {
  className?: string;
  brandSlot?: ReactNode;
  linkGroups?: FooterLinkGroup[];
  contactLabel?: string;
  copyright?: string;
}

const defaultLinkGroups: FooterLinkGroup[] = [
  {
    title: "legal",
    links: [
      { label: "terms of service", href: "/terms", icon: "file-text" },
      { label: "privacy policy", href: "/privacy", icon: "shield" },
    ],
  },
  {
    title: "resources",
    links: [
      { label: "blog", href: "https://blog.tangled.org", icon: "book-open", external: true },
      { label: "docs", href: "https://tangled.org/@tangled.org/core/tree/master/docs", icon: "book" },
      { label: "source", href: "https://tangled.org/@tangled.org/core", icon: "code" },
      { label: "brand", href: "https://tangled.org/brand", icon: "paintbrush" },
    ],
  },
  {
    title: "social",
    links: [
      { label: "discord", href: "https://chat.tangled.org", icon: "message-circle", external: true },
      { label: "irc", href: "https://web.libera.chat/#tangled", icon: "hash", external: true },
      { label: "bluesky", href: "https://bsky.app/profile/tangled.org", icon: "message-circle", external: true },
    ],
  },
  {
    title: "contact",
    links: [
      { label: "team@tangled.org", href: "mailto:team@tangled.org", icon: "mail" },
      { label: "security@tangled.org", href: "mailto:security@tangled.org", icon: "shield-check" },
    ],
  },
];

export function Footer({
  className,
  brandSlot,
  linkGroups = defaultLinkGroups,
  contactLabel = "",
  copyright = "© 2025 Tangled Labs Oy. All rights reserved.",
}: FooterProps) {
  return (
    <footer className={clsx("px-1 col-span-full md:col-span-1 md:col-start-2 mt-12", className)}>
      <div className="w-full p-4 md:p-8 bg-white dark:bg-gray-800 rounded-t drop-shadow-sm">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-col lg:flex-row justify-between items-start text-gray-600 dark:text-gray-400 text-sm gap-8">
            <div className="mb-4 md:mb-0">
              {brandSlot ?? (
                <a
                  href="/"
                  className="flex gap-2 font-semibold italic no-underline hover:no-underline items-center"
                >
                  <BrandMark />
                </a>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-4 sm:gap-6 md:gap-2 gap-6 flex-1">
              {linkGroups.map((group) => (
                <div className="flex flex-col gap-1" key={group.title}>
                  <div className="text-gray-900 dark:text-gray-200 font-bold text-xs uppercase tracking-wide mb-1">
                    {group.title}
                  </div>
                  {group.links.map((link) => (
                    <a
                      key={link.href + link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:underline inline-flex gap-1 items-center"
                    >
                      {link.icon && <Icon name={link.icon} className="w-4 h-4 flex-shrink-0" />}
                      {link.label}
                    </a>
                  ))}
                </div>
              ))}
            </div>

            <div className="text-center lg:text-right flex-shrink-0 text-xs text-gray-500 dark:text-gray-400">
              {contactLabel && <div className="mb-1 uppercase tracking-wide">{contactLabel}</div>}
              <div>{copyright}</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
