import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-ivory px-6 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-5xl text-forest">This path is still in the garden</h1>
      <p className="mt-4 max-w-md text-sm text-ink/70">
        The page you asked for isn’t here. Return home, or request a stay.
      </p>
      <div className="mt-8 flex gap-3">
        <Button href="/" variant="outline">
          Home
        </Button>
        <Button href="/book">Book your stay</Button>
      </div>
    </section>
  );
}
