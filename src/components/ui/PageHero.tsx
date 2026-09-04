import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/cn";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  crumbs,
  compact = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: { src: string; alt: string };
  crumbs?: Crumb[];
  compact?: boolean;
}) {
  return (
    <section className={cn("relative bg-ivory", compact ? "pt-10 pb-6" : "pt-16 pb-10 md:pt-20")}>
      <Container>
        {crumbs ? <div className="mb-8"><Breadcrumbs items={crumbs} /></div> : null}
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow ? <p className="eyebrow mb-5">{eyebrow}</p> : null}
          <h1 className="font-display text-4xl leading-[1.08] text-forest sm:text-5xl md:text-6xl lg:text-7xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink/70 md:text-lg">
              {subtitle}
            </p>
          ) : null}
        </div>
      </Container>
      {image ? (
        <div className="relative mt-12 h-[46vh] min-h-[280px] w-full overflow-hidden md:h-[58vh]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
      ) : null}
    </section>
  );
}
