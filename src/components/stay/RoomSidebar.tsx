import type { Room } from "@/content/rooms";
import { formatFromPrice } from "@/lib/format";
import { AmenityIcon } from "@/components/ui/IconRow";
import { Button } from "@/components/ui/Button";

export function RoomSidebar({ room }: { room: Room }) {
  return (
    <aside className="border border-hairline bg-paper p-8">
      <p className="eyebrow">At a glance</p>
      <p className="mt-4 font-display text-3xl text-forest">{formatFromPrice(room.fromPrice)}</p>
      <p className="mt-2 text-sm text-moss">{room.occupancy}</p>
      <ul className="mt-8 space-y-4">
        {room.amenities.map((item) => (
          <li key={item.label} className="flex items-center gap-3 text-sm text-forest">
            <AmenityIcon name={item.icon} className="h-5 w-5 shrink-0" />
            {item.label}
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Button href={`/book?room=${room.slug}&intent=staycation`} className="w-full">
          Request to book
        </Button>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-ink/55">{room.priceNote}</p>
    </aside>
  );
}
