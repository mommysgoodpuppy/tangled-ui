import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Bell,
  BellOff,
  Book,
  BookMarked,
  BookOpen,
  CircleDot,
  Code,
  FileText,
  GitFork,
  GitPullRequest,
  Hash,
  Mail,
  MessageCircle,
  Paintbrush,
  Plus,
  Settings,
  Shield,
  ShieldCheck,
  Star,
} from "lucide-react";

const iconMap = {
  "arrow-right": ArrowRight,
  bell: Bell,
  "bell-off": BellOff,
  book: Book,
  "book-marked": BookMarked,
  "book-open": BookOpen,
  "circle-dot": CircleDot,
  code: Code,
  "file-text": FileText,
  "git-fork": GitFork,
  "git-pull-request": GitPullRequest,
  hash: Hash,
  mail: Mail,
  "message-circle": MessageCircle,
  paintbrush: Paintbrush,
  plus: Plus,
  settings: Settings,
  shield: Shield,
  "shield-check": ShieldCheck,
  star: Star,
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
