import Link from "next/link";
import { AdminLogout } from "@/components/admin/AdminLogout";

export const dynamic = "force-dynamic";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/stays", label: "Stays" },
  { href: "/admin/dining", label: "Dining" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/settings", label: "Settings" },
];

export default function AdminConsoleLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-ivory">
      <aside className="hidden w-56 shrink-0 flex-col border-r border-hairline bg-paper px-5 py-8 md:flex">
        <p className="font-display text-xl tracking-[0.12em] text-forest">THE GREENERY</p>
        <p className="mt-1 text-[10px] tracking-[0.22em] uppercase text-moss">Staff</p>
        <nav className="mt-10 flex flex-col gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] tracking-[0.18em] uppercase text-forest/80 hover:text-leaf"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto pt-8">
          <AdminLogout />
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-hairline bg-paper px-5 py-4 md:hidden">
          <p className="text-[11px] tracking-[0.2em] uppercase text-forest">Staff</p>
          <AdminLogout />
        </header>
        <nav className="flex gap-3 overflow-x-auto border-b border-hairline px-4 py-3 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="shrink-0 text-[10px] tracking-[0.16em] uppercase text-forest"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex-1 px-5 py-8 md:px-10">{children}</div>
      </div>
    </div>
  );
}
