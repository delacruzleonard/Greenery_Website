import { getAnnouncement, getPublicContact } from "@/lib/cms";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const [announcement, contact] = await Promise.all([getAnnouncement(), getPublicContact()]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <AnnouncementBar text={announcement} />
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer contact={contact} />
    </>
  );
}
