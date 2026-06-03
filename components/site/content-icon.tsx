import {
  BadgeCheck,
  Building2,
  Car,
  ClipboardCheck,
  Diamond,
  Handshake,
  HeartHandshake,
  Home,
  KeyRound,
  Landmark,
  MapPin,
  Route,
  ShieldCheck,
  Store,
  type LucideIcon,
  Zap,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  advisory: Landmark,
  client: HeartHandshake,
  commercial: Building2,
  documentation: ClipboardCheck,
  estate: Home,
  land: Home,
  management: KeyRound,
  Car,
  MapPin,
  Road: Route,
  ShieldCheck,
  speed: Zap,
  Store,
  trust: Handshake,
  value: Diamond,
};

export function ContentIcon({
  name,
  className = "size-8",
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? BadgeCheck;
  return <Icon aria-hidden="true" className={className} />;
}
