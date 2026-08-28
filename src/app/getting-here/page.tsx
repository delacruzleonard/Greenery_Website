import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Getting Here",
  description: "How to reach The Greenery in Sabang, Baliwag, Bulacan — about 1.5 hours from Metro Manila.",
};

export default function GettingHerePage() {
  return (
    <>
      <PageHero
        eyebrow="Directions"
        title="Getting here"
        subtitle={site.travelTime}
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Getting Here" },
        ]}
      />
      <section className="bg-ivory pb-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="font-display text-3xl text-forest">By car</h2>
            <ol className="mt-6 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-ink/75">
              <li>Take NLEX north from Metro Manila.</li>
              <li>Exit toward Balagtas, then continue on the Plaridel Bypass Road.</li>
              <li>Make your way to Brgy. Sabang and Rio Vista Subdivision.</li>
              <li>Arrive at {site.address.line1}.</li>
            </ol>
            <p className="mt-4 text-sm text-ink/55">
              Exact turns change with roadworks — use the map pin for live navigation.
            </p>
            <h2 className="mt-12 font-display text-3xl text-forest">By public transport</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/75">
              Ride a Baliwag Transit bus bound for Baliuag. From the town proper, take a tricycle to Rio Vista Subdivision / The Greenery.
            </p>
            <p className="mt-8 text-sm text-forest">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
            <div className="mt-8">
              <Button href={site.mapLink} variant="brass">
                Open in Google Maps
              </Button>
            </div>
          </div>
          <div className="min-h-[360px] overflow-hidden border border-hairline bg-paper">
            <iframe
              title="Map of The Greenery Baliwag"
              src={site.mapEmbed}
              className="h-full min-h-[420px] w-full"
              loading="lazy"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
