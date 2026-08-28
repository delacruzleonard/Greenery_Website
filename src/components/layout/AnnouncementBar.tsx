import { site } from "@/content/site";

export function AnnouncementBar() {
  return (
    <div className="bg-forest text-ivory">
      <p className="px-4 py-2 text-center text-[10px] tracking-[0.22em] uppercase sm:text-[11px]">
        {site.announcement}
      </p>
    </div>
  );
}
