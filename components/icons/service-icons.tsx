import {
  AlertTriangle,
  Building2,
  ClipboardCheck,
  Droplets,
  Flame,
  ShieldCheck,
  Sparkles,
  Wrench,
  type LucideIcon
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  emergency: AlertTriangle,
  drain: Droplets,
  hvac: Flame,
  "water-heater": Wrench,
  maintenance: ClipboardCheck,
  restoration: ShieldCheck,
  commercial: Building2,
  "water-quality": Sparkles
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Wrench;
  return <Icon aria-hidden="true" className={className} strokeWidth={2.4} />;
}
