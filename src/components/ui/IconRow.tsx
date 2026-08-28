import {
  Waves,
  Home,
  UtensilsCrossed,
  PartyPopper,
  Sailboat,
  Flower2,
  Snowflake,
  Wifi,
  Tv,
  ShowerHead,
  Coffee,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

const icons: Record<string, LucideIcon> = {
  waves: Waves,
  home: Home,
  utensils: UtensilsCrossed,
  party: PartyPopper,
  lake: Sailboat,
  garden: Flower2,
  snowflake: Snowflake,
  wifi: Wifi,
  tv: Tv,
  shower: ShowerHead,
  coffee: Coffee,
  users: Users,
};

export function AmenityIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? Home;
  return <Icon className={cn("text-brass", className)} strokeWidth={1.15} />;
}

export function IconRow({
  items,
}: {
  items: { icon: string; label: string }[];
}) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
      {items.map((item) => (
        <li key={item.label} className="flex flex-col items-center text-center">
          <AmenityIcon name={item.icon} className="h-8 w-8" />
          <span className="mt-3 text-[11px] tracking-[0.18em] uppercase text-forest">
            {item.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
