import {
  BookOpen,
  Briefcase,
  Clock,
  Compass,
  FileSearch,
  FileText,
  Gavel,
  Handshake,
  House,
  Lock,
  MessageSquare,
  Receipt,
  Scale,
  Shield,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ContentIconKey } from "@/data/content";
import type { PracticeIconKey } from "@/data/practice-areas";

export type IconKey = PracticeIconKey | ContentIconKey;

const icons: Record<IconKey, LucideIcon> = {
  scale: Scale,
  gavel: Gavel,
  users: Users,
  home: House,
  briefcase: Briefcase,
  shield: Shield,
  receipt: Receipt,
  handshake: Handshake,
  "file-text": FileText,
  "shield-check": ShieldCheck,
  "message-square": MessageSquare,
  "file-search": FileSearch,
  lock: Lock,
  compass: Compass,
  "book-open": BookOpen,
  clock: Clock,
};

interface IconProps {
  name: IconKey;
  size?: number;
  className?: string;
}

/** Maps a content icon key (kept as plain data) to its Lucide icon. */
export default function Icon({ name, size = 22, className }: IconProps) {
  const Component = icons[name];
  return <Component size={size} strokeWidth={1.5} aria-hidden="true" className={className} />;
}
