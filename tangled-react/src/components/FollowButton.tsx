import { clsx } from "clsx";

import { Button } from "./Button";
import { Icon } from "./Icon";

export interface FollowButtonProps {
  isFollowing?: boolean;
  isLoading?: boolean;
  onClick?: () => void;
  className?: string;
  children?: string;
}

export function FollowButton({
  isFollowing = false,
  isLoading = false,
  onClick,
  className,
  children,
}: FollowButtonProps) {
  const label = children ?? (isFollowing ? "unfollow" : "follow");

  return (
    <Button
      onClick={onClick}
      className={clsx("w-full flex items-center gap-2 group", className)}
    >
      <Icon
        name={isFollowing ? "user-round-minus" : "user-round-plus"}
        className="w-4 h-4"
      />
      {label}
      <Icon
        name="loader-circle"
        className={clsx(
          "w-4 h-4 animate-spin",
          isLoading ? "inline" : "hidden",
        )}
      />
    </Button>
  );
}
