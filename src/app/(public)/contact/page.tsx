import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Button } from "@/components/ui/Button";
import { getPublicContact, getRestaurants, getRooms, getSettingsMap } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact The Greenery Hotel and Resort in Baliwag, Bulacan.",
};

export default async function ContactPage() {
  const [rooms, restaurants, contact, settings] = await Promise.all([
    getRooms(),
    getRestaurants(),
    getPublicContact(),
    getSettingsMap(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Reception"
        title="Contact us"
        subtitle="Your adventure — and your celebration — starts with a message."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Contact" },
        ]}
      />
      <section className="bg-ivory pb-24">
        <Container className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="font-display text-3xl text-forest">The Greenery</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/75">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="eyebrow">Rooms</dt>
                <dd className="mt-2">
                  <a href={`mailto:${contact.roomsEmail}`} className="text-leaf">
                    {contact.roomsEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Phone</dt>
                <dd className="mt-2 text-forest">
                  Globe{" "}
                  <a href={contact.globeHref} className="hover:text-leaf">
                    {contact.globe}
                  </a>
                  <br />
                  Sun{" "}
                  <a href={contact.sunHref} className="hover:text-leaf">
                    {contact.sun}
                  </a>
                  <br />
                  Landline{" "}
                  <a href={contact.landlineHref} className="hover:text-leaf">
                    {contact.landline}
                  </a>
                </dd>
              </div>
            </dl>
            <h3 className="mt-10 font-display text-2xl text-forest">Restaurants</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink/75">
              {restaurants.map((item) => (
                <li key={item.slug}>
                  <span className="text-forest">{item.name}</span> — {item.phone}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.social.facebook} variant="outline">
                Facebook
              </Button>
              <Button href={site.social.instagram} variant="outline">
                Instagram
              </Button>
            </div>
          </div>
          <div>
            <Suspense fallback={<p className="text-sm text-moss">Loading form…</p>}>
              <InquiryForm
                compact
                rooms={rooms.map((room) => ({ slug: room.slug, name: room.name }))}
                roomsEmail={contact.roomsEmail}
                ratesDisclaimer={settings.ratesDisclaimer}
              />
            </Suspense>
          </div>
        </Container>
        <Container className="mt-16">
          <iframe
            title="Map of The Greenery Baliwag"
            src={site.mapEmbed}
            className="h-[380px] w-full border border-hairline"
            loading="lazy"
          />
        </Container>
      </section>
    </>
  );
}
