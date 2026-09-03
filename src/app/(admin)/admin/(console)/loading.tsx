export default function AdminLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-3 w-16 bg-sage" />
      <div className="mt-3 h-10 w-48 bg-sage/80" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-28 border border-hairline bg-paper" />
        ))}
      </div>
    </div>
  );
}
