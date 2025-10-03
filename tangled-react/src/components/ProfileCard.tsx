import { clsx } from "clsx";

import { Button } from "./Button";
import { FollowButton } from "./FollowButton";
import { Icon, type IconName } from "./Icon";

export interface ProfileCardLink {
  href: string;
  label?: string;
  icon?: IconName;
}

export interface ProfileCardProps {
  displayName: string;
  handle: string;
  avatarUrl: string;
  rssUrl?: string;
  description?: string;
  location?: string;
  blueskyUrl?: string;
  links?: ProfileCardLink[];
  followerCount: string | number;
  followingCount: string | number;
  isSelf?: boolean;
  isFollowing?: boolean;
  isFollowLoading?: boolean;
  onFollowToggle?: () => void;
  onEditProfile?: () => void;
  className?: string;
}

export function ProfileCard({
  displayName,
  handle,
  avatarUrl,
  rssUrl,
  description,
  location,
  blueskyUrl,
  links = [],
  followerCount,
  followingCount,
  isSelf = false,
  isFollowing = false,
  isFollowLoading = false,
  onFollowToggle,
  onEditProfile,
  className,
}: ProfileCardProps) {
  const ident = handle.startsWith("@") ? handle : `@${handle}`;

  const followerFollowing = (
    <div className="flex items-center gap-2 my-2 overflow-hidden text-ellipsis whitespace-nowrap max-w-full text-sm">
      <span className="flex-shrink-0">
        <Icon name="users" className="w-4 h-4" />
      </span>
      <span className="text-gray-700 dark:text-gray-200">
        <a href={`/${ident}?tab=followers`}>{followerCount} followers</a>
      </span>
      <span className="select-none text-gray-400">·</span>
      <span className="text-gray-700 dark:text-gray-200">
        <a href={`/${ident}?tab=following`}>{followingCount} following</a>
      </span>
    </div>
  );

  return (
    <div className={clsx("grid grid-cols-3 md:grid-cols-1 gap-1 items-center", className)}>
      <div className="col-span-1 flex justify-center items-center">
        <div className="w-3/4 aspect-square relative rounded-full bg-slate-200 dark:bg-gray-700">
          <img
            src={avatarUrl}
            alt=""
            className="absolute inset-0 h-full w-full rounded-full bg-slate-200 dark:bg-gray-700 object-cover p-2"
          />
        </div>
      </div>

      <div className="col-span-2 flex flex-col gap-2">
        <div className="flex items-center gap-2 overflow-hidden">
          <p
            title={ident}
            className="text-lg font-bold dark:text-white overflow-hidden text-ellipsis whitespace-nowrap"
          >
            {ident}
          </p>
          {rssUrl && (
            <a href={rssUrl} aria-label="RSS feed">
              <Icon name="rss" className="w-4 h-4" />
            </a>
          )}
        </div>

        <div className="md:hidden">{followerFollowing}</div>
      </div>

      <div className="col-span-3 md:col-span-full">
        <div className="text-sm" id="profile-bio">
          {description && (
            <p className="text-base pb-4 md:pb-2 text-gray-800 dark:text-gray-100">
              {description}
            </p>
          )}

          <div className="hidden md:block">{followerFollowing}</div>

          <div className="flex flex-col gap-2 mb-2 overflow-hidden text-ellipsis whitespace-nowrap max-w-full">
            {location && (
              <div className="flex items-center gap-2">
                <Icon name="map-pin" className="w-4 h-4 flex-shrink-0" />
                <span>{location}</span>
              </div>
            )}

            {blueskyUrl && (
              <div className="flex items-center gap-2">
                <Icon name="link" className="w-4 h-4 flex-shrink-0" />
                <a href={blueskyUrl}>{ident}</a>
              </div>
            )}

            {links.map((link) => (
              <div key={link.href} className="flex items-center gap-2">
                <Icon
                  name={link.icon ?? "link"}
                  className="w-4 h-4 flex-shrink-0"
                />
                <a href={link.href}>{link.label ?? link.href}</a>
              </div>
            ))}
          </div>

          {!isSelf ? (
            <FollowButton
              isFollowing={isFollowing}
              isLoading={isFollowLoading}
              onClick={onFollowToggle}
            />
          ) : (
            <Button
              className="w-full flex items-center gap-2"
              onClick={onEditProfile}
            >
              <Icon name="pencil" className="w-4 h-4" />
              edit profile
            </Button>
          )}
        </div>

        <div id="update-profile" className="text-red-400 dark:text-red-500" />
      </div>
    </div>
  );
}
