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
            This website is a frontend for {site.legalName}. Inquiry forms currently store a copy of your request in your browser session and can open an email draft to {site.contact.roomsEmail}. We do not operate a server-side database in this phase.
          </p>
          <p>
            When email or a booking API is connected, we will use the details you submit only to respond to stay, dining, and event requests. We will not sell your information.
          </p>
          <p>
            For questions, write to {site.contact.roomsEmail}.
          </p>
        </Container>
      </section>
    </>
  );
}
