"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { leftNav, mobileNav, rightNav } from "@/content/navigation";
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
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
          "relative mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-4 transition-[height] duration-300 md:px-6",
          scrolled ? "h-[68px]" : "h-[84px]",
        )}
      >
        <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary left">
          {leftNav.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>

        <Link
          href="/"
          className="justify-self-start xl:justify-self-center"
          aria-label="The Greenery home"
        >
          <span className="block font-display text-xl tracking-[0.18em] text-forest md:text-2xl">
            THE GREENERY
          </span>
          <span className="hidden text-[9px] tracking-[0.32em] uppercase text-moss xl:block text-center">
            Hotel & Resort · Baliwag
          </span>
        </Link>

        <div className="flex items-center justify-end gap-6">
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
            className="xl:hidden text-forest"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X strokeWidth={1.25} /> : <Menu strokeWidth={1.25} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="absolute left-0 right-0 top-full z-40 h-[100dvh] bg-ivory xl:hidden">
          <nav className="flex h-[calc(100dvh-84px)] flex-col px-8 pt-10" aria-label="Mobile">
            <ul className="flex flex-col gap-6">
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
            <div className="mt-auto pb-12">
              <Button href="/book" className="w-full" onClick={() => setOpen(false)}>
                Book Your Stay
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
