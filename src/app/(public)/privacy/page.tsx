import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How The Greenery handles inquiry information on this website.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy"
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Privacy" },
        ]}
      />
      <section className="bg-ivory pb-24">
        <Container className="max-w-3xl space-y-6 text-sm leading-relaxed text-ink/75">
          <p>
            This website is for {site.legalName}. Stay, dining, and event inquiries are stored so our reservations team can reply. We do not sell your information.
          </p>
          <p>
            When you submit the inquiry form, we keep your name, contact details, dates, and notes in our database. Optional email drafts are addressed to {site.contact.roomsEmail} unless staff update that address in admin settings.
          </p>
          <p>
            For questions, write to {site.contact.roomsEmail}.
          </p>
        </Container>
      </section>
    </>
  );
}
