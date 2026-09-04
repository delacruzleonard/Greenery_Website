export function AnnouncementBar({ text }: { text: string }) {
  return (
    <div className="bg-forest text-ivory">
      <p className="px-3 py-1.5 text-center text-[10px] leading-relaxed tracking-[0.08em] uppercase sm:px-4 sm:py-2 sm:tracking-[0.18em] sm:text-[11px]">
        {text}
      </p>
    </div>
  );
}
