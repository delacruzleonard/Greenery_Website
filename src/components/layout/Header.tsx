"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { leftNav, mobileNav, rightNav } from "@/content/navigation";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="text-[11px] tracking-[0.22em] uppercase text-forest/90 transition-colors hover:text-leaf"
    >
      {label}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-hairline bg-ivory/92 backdrop-blur-md"
          : "border-transparent bg-ivory",
      )}
    >
      <div
        className={cn(
          "relative mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 transition-[height] duration-300 md:h-[4.5rem] md:px-6 xl:grid xl:h-[88px] xl:grid-cols-[1fr_auto_1fr] xl:items-center",
          scrolled && "xl:h-[72px]",
        )}
      >
        <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary left">
          {leftNav.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>

        <Link
          href="/"
          className="flex min-w-0 shrink items-center xl:justify-self-center"
          aria-label="The Greenery home"
        >
          <BrandLogo priority className="h-12 md:h-14 xl:h-16" />
        </Link>

        <div className="flex items-center justify-end gap-3 md:gap-6">
          <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary right">
            {rightNav.map((item) => (
              <NavLink key={item.href} {...item} />
            ))}
          </nav>
          <div className="hidden md:block">
            <Button href="/book" variant="outline" className="px-4 py-2.5">
              Book Your Stay
            </Button>
          </div>
          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center text-forest xl:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" strokeWidth={1.75} /> : <Menu className="h-6 w-6" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] flex flex-col bg-ivory xl:hidden"
        >
          <div className="flex h-16 items-center justify-between gap-3 px-4 md:h-[4.5rem] md:px-6">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex min-w-0 items-center"
              aria-label="The Greenery home"
            >
              <BrandLogo className="h-12" />
            </Link>
            <button
              type="button"
              className="flex h-11 w-11 shrink-0 items-center justify-center text-forest"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-6 w-6" strokeWidth={1.75} />
            </button>
          </div>
          <nav
            className="flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4"
            aria-label="Mobile"
          >
            <ul className="flex flex-col gap-5">
              {mobileNav
                .filter((item) => item.href !== "/book")
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="font-display text-3xl text-forest"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
            <div className="mt-auto pt-10">
              <Button href="/book" className="w-full min-h-12" onClick={() => setOpen(false)}>
                Book Your Stay
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
