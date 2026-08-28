import Link from "next/link";

export type Crumb = { href?: string; label: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="eyebrow text-moss">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.href ? (
              <Link href={item.href} className="hover:text-brass transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-forest">{item.label}</span>
            )}
            {index < items.length - 1 ? <span className="text-hairline">/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
