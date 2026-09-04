"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { AdminLogout } from "@/components/admin/AdminLogout";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/stays", label: "Stays" },
  { href: "/admin/dining", label: "Dining" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/experiences", label: "Experiences" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/look", label: "Look" },
  { href: "/admin/settings", label: "Settings" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavItem({
  href,
  label,
  pathname,
  onNavigate,
  variant,
}: {
  href: string;
  label: string;
  pathname: string;
  onNavigate: (href: string) => void;
  variant: "side" | "mobile";
}) {
  const active = isActive(pathname, href);
  const reduce = useReducedMotion();

  return (
    <Link
      href={href}
      prefetch
      onClick={() => onNavigate(href)}
      className={cn(
        "relative transition-colors duration-200",
        variant === "side"
          ? "py-2 text-[11px] tracking-[0.18em] uppercase"
          : "shrink-0 py-1 text-[10px] tracking-[0.16em] uppercase",
        active ? "text-leaf" : "text-forest/70 hover:text-forest",
      )}
    >
      {label}
      {active ? (
        reduce ? (
          <span
            className={cn(
              "absolute bg-brass",
              variant === "side" ? "bottom-0 left-0 h-px w-10" : "-bottom-1 left-0 right-0 h-px",
            )}
          />
        ) : (
          <motion.span
            layoutId={variant === "side" ? "staff-nav" : "staff-nav-mobile"}
            className={cn(
              "absolute bg-brass",
              variant === "side" ? "bottom-0 left-0 h-px w-10" : "-bottom-1 left-0 right-0 h-px",
            )}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          />
        )
      ) : null}
    </Link>
  );
}

export function AdminNav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  const navigating = Boolean(pendingHref && pendingHref !== pathname);

  return (
    <div className="flex min-h-screen bg-ivory">
      <div
        className={cn(
          "pointer-events-none fixed left-0 right-0 top-0 z-50 h-0.5 origin-left bg-brass transition-transform duration-200",
          navigating ? "scale-x-100" : "scale-x-0",
        )}
      />
      <aside className="hidden w-56 shrink-0 flex-col border-r border-hairline bg-paper px-5 py-8 md:flex">
        <Link href="/" className="block w-fit" aria-label="The Greenery home">
          <BrandLogo className="h-14" />
        </Link>
        <p className="mt-1 text-[10px] tracking-[0.22em] uppercase text-moss">Staff</p>
        <nav className="mt-10 flex flex-col gap-1">
          {links.map((link) => (
            <NavItem
              key={link.href}
              href={link.href}
              label={link.label}
              pathname={pathname}
              onNavigate={setPendingHref}
              variant="side"
            />
          ))}
        </nav>
        <div className="mt-auto pt-8">
          <AdminLogout />
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-hairline bg-paper px-5 py-4 md:hidden">
          <p className="text-[11px] tracking-[0.2em] uppercase text-forest">Staff</p>
          <AdminLogout />
        </header>
        <nav className="flex gap-4 overflow-x-auto border-b border-hairline px-4 py-3 md:hidden">
          {links.map((link) => (
            <NavItem
              key={link.href}
              href={link.href}
              label={link.label}
              pathname={pathname}
              onNavigate={setPendingHref}
              variant="mobile"
            />
          ))}
        </nav>
        <div className="flex-1 px-5 py-8 md:px-10">{children}</div>
      </div>
    </div>
  );
}
