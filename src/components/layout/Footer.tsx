"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";
import type { PublicContact } from "@/lib/cms";
import { footerColumns } from "@/content/navigation";
import { Container } from "@/components/ui/Container";
import { LeafShadow } from "@/components/ui/LeafShadow";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="4" strokeWidth="1.4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer({ contact }: { contact: PublicContact }) {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-forest text-ivory">
      <LeafShadow className="right-[-80px] bottom-[-40px] h-[520px] w-[440px]" />
      <Container className="relative py-20">
        <div className="flex flex-col gap-10 border-b border-ivory/15 pb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex rounded-sm bg-paper p-2">
              <BrandLogo blend={false} className="h-20 w-auto" />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
              {site.tagline}. {site.address.short}.
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 hover:border-brass hover:text-brass"
            >
              <FacebookIcon />
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 hover:border-brass hover:text-brass"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <p className="eyebrow text-brass">{column.title}</p>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ivory/75 transition-colors hover:text-ivory"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid gap-10 border-t border-ivory/15 pt-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow mb-4">Visit</p>
            <p className="text-sm leading-relaxed text-ivory/80">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
            <p className="mt-4 text-sm text-ivory/80">
              <a href={contact.globeHref} className="hover:text-brass">
                {contact.globe}
              </a>
              {" · "}
              <a href={`mailto:${contact.roomsEmail}`} className="hover:text-brass">
                {contact.roomsEmail}
              </a>
            </p>
            <Link href={site.mapLink} className="mt-3 inline-block text-[11px] tracking-[0.2em] uppercase text-brass">
              Open map
            </Link>
          </div>

          <div>
            <p className="font-display text-2xl">Stay connected</p>
            {subscribed ? (
              <p className="mt-4 text-sm text-ivory/75">Thank you. We’ll keep you posted on offers and events.</p>
            ) : (
              <form
                className="mt-5 flex flex-col gap-3 sm:flex-row"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSubscribed(true);
                }}
              >
                <label className="sr-only" htmlFor="newsletter-email">
                  Email
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Your email"
                  className="h-12 flex-1 border border-ivory/20 bg-transparent px-4 text-sm text-ivory placeholder:text-ivory/40"
                />
                <Button type="submit" variant="brass" className="sm:px-8">
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </div>

        <p className="mt-12 text-[11px] tracking-[0.16em] uppercase text-ivory/45">
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          <span className="mx-2">·</span>
          <Link href="/admin/login" className="text-ivory/30 transition-colors hover:text-ivory/60">
            Staff
          </Link>
        </p>
      </Container>
    </footer>
  );
}
