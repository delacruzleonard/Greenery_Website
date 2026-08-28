import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { LeafShadow } from "@/components/ui/LeafShadow";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description: "Request a stay, table, or event at The Greenery. No walk-ins — we confirm after inquiry.",
};

export default function BookPage() {
  return (
    <div className="relative overflow-hidden">
      <LeafShadow className="right-[-60px] top-20 h-[560px] w-[480px]" />
      <PageHero
        eyebrow="Reservations"
        title="Request to book"
        subtitle="We do not take walk-ins. Please inquire at least two to three days ahead. Our team confirms dates, rates, and availability by email or phone."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Book" },
        ]}
      />
      <section className="relative bg-ivory pb-28">
        <Container className="max-w-3xl">
          <Suspense fallback={<p className="text-sm text-moss">Loading form…</p>}>
            <InquiryForm />
          </Suspense>
          <p className="mt-12 text-center text-sm text-ink/60">
            Or write {site.contact.roomsEmail} · {site.contact.globe}
          </p>
        </Container>
      </section>
    </div>
  );
}
