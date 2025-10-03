export interface BrandMarkProps {
  label?: string;
  badge?: string;
  className?: string;
  hideTextOnMobile?: boolean;
}

export function BrandMark({
  label = "tangled",
  badge = "alpha",
  className,
  hideTextOnMobile = false,
}: BrandMarkProps) {
  const labelClasses = hideTextOnMobile ? "font-bold text-xl not-italic hidden md:inline" : "font-bold text-xl not-italic";
  const badgeClasses = hideTextOnMobile
    ? "font-normal not-italic text-xs rounded bg-gray-100 dark:bg-gray-700 px-1 hidden md:inline"
    : "font-normal not-italic text-xs rounded bg-gray-100 dark:bg-gray-700 px-1";

  return (
    <span className={className ?? "flex items-center gap-2"}>
      <span className="flex items-center justify-center rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 size-8 text-white text-lg font-bold">
        t
      </span>
      <span className={labelClasses}>{label}</span>
      <span className={badgeClasses}>{badge}</span>
    </span>
  );
}
