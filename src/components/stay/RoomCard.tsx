import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/content/rooms";
import { formatFromPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";

export function RoomCard({ room }: { room: Room }) {
  const cover = room.images[0];
  return (
    <article className="group">
      <Link href={`/stay/${room.slug}`} className="block">
        <div className="relative aspect-[5/4] overflow-hidden bg-ivory">
          {cover?.src ? (
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          ) : null}
        </div>
      </Link>
      <p className="eyebrow mt-5">{room.category}</p>
      <h3 className="mt-2 font-display text-3xl text-forest">{room.name}</h3>
      <p className="mt-2 text-sm text-moss">{room.occupancy}</p>
      <p className="mt-3 text-sm leading-relaxed text-ink/70">{room.summary}</p>
      <p className="mt-4 text-sm text-forest">{formatFromPrice(room.fromPrice)}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button href={`/stay/${room.slug}`} variant="brass">
          View stay
        </Button>
        <Button href={`/book?room=${room.slug}&intent=staycation`} variant="primary">
          Inquire
        </Button>
      </div>
    </article>
  );
}
