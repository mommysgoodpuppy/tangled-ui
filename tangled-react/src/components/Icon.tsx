import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Bell,
  BellOff,
  Book,
  BookMarked,
  BookOpen,
  BookPlus,
  CircleDot,
  Code,
  FileText,
  GitFork,
  GitMerge,
  GitPullRequest,
  GitPullRequestClosed,
  Hash,
  Link as LinkIcon,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  Paintbrush,
  Pencil,
  Plus,
  Rss,
  Settings,
  Shield,
  ShieldCheck,
  Star,
  UserRoundMinus,
  UserRoundPlus,
  Users,
} from "lucide-react";

const iconMap = {
  "arrow-right": ArrowRight,
  bell: Bell,
  "bell-off": BellOff,
  book: Book,
  "book-marked": BookMarked,
  "book-open": BookOpen,
  "book-plus": BookPlus,
  "circle-dot": CircleDot,
  code: Code,
  "file-text": FileText,
  "git-fork": GitFork,
  "git-merge": GitMerge,
  "git-pull-request": GitPullRequest,
  "git-pull-request-closed": GitPullRequestClosed,
  hash: Hash,
  link: LinkIcon,
  "loader-circle": LoaderCircle,
  mail: Mail,
  "map-pin": MapPin,
  "message-circle": MessageCircle,
  paintbrush: Paintbrush,
  pencil: Pencil,
  plus: Plus,
  rss: Rss,
  settings: Settings,
  shield: Shield,
  "shield-check": ShieldCheck,
  star: Star,
  "user-round-minus": UserRoundMinus,
  "user-round-plus": UserRoundPlus,
  users: Users,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;

export interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  const Component = iconMap[name];
  if (!Component) {
    return null;
  }

  return <Component className={className} />;
}

export function getIconComponent(name: IconName): LucideIcon {
  return iconMap[name];
}
