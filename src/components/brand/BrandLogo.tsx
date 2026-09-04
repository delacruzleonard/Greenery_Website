import Image from "next/image";
import { cn } from "@/lib/cn";

export const brandLogoSrc = "/images/logo.png";

export function BrandLogo({
  className,
  priority = false,
  blend = true,
}: {
  className?: string;
  priority?: boolean;
  blend?: boolean;
}) {
  return (
    <Image
      src={brandLogoSrc}
      alt="The Greenery"
      width={500}
      height={500}
      priority={priority}
      className={cn("h-12 w-auto object-contain", blend && "mix-blend-multiply", className)}
    />
  );
}
