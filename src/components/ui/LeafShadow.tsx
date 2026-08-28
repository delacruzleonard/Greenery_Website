import { cn } from "@/lib/cn";

export function LeafShadow({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none absolute select-none", className)}
      viewBox="0 0 600 700"
      fill="none"
      aria-hidden="true"
    >
      <g opacity="0.09" fill="#1C3A2E">
        <path d="M312 42c48 38 92 94 108 162 18 76-6 142-58 198-42 46-102 78-162 86-28 4-48-18-40-44 14-48 8-98-18-140C116 248 86 184 98 118c8-44 52-70 96-62 48 8 86-4 118-14Z" />
        <path d="M420 210c36 28 64 72 70 118 8 58-22 108-64 146-28 26-66 42-104 46-22 2-36-16-28-36 12-34 6-70-16-100-28-38-48-84-40-130 6-32 38-52 70-46 36 8 72 0 112-0Z" />
        <path d="M188 320c40 22 72 62 78 108 8 52-18 98-56 132-24 22-58 36-92 38-20 2-32-14-24-32 10-30 4-62-16-88-26-34-42-74-34-114 6-28 34-46 62-40 32 6 58-2 82-4Z" />
      </g>
    </svg>
  );
}
