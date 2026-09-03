export function AdminEmpty({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-8 border border-dashed border-hairline bg-paper px-6 py-14 text-center">
      <p className="text-sm leading-relaxed text-ink/65">{children}</p>
    </div>
  );
}
