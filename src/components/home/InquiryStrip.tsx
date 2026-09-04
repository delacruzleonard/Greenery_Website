"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

type RoomChoice = { slug: string; name: string };

export function InquiryStrip({ rooms }: { rooms: RoomChoice[] }) {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState("2");
  const [room, setRoom] = useState(rooms[0]?.slug ?? "");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      adults,
      room,
      intent: "staycation",
    });
    router.push(`/book?${params.toString()}`);
  }

  return (
    <section className="bg-ivory py-16 md:py-20">
      <Container>
        <form
          onSubmit={onSubmit}
          className="border border-hairline bg-paper px-4 py-6 sm:px-6 md:px-10 md:py-10"
        >
          <p className="eyebrow text-center">Request a stay</p>
          <h2 className="mt-3 text-center font-display text-3xl text-forest md:text-4xl">
            Tell us when you’d like to arrive
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            <label className="block text-[11px] tracking-[0.16em] uppercase text-moss">
              Check-in
              <input
                type="date"
                required
                value={checkIn}
                onChange={(event) => setCheckIn(event.target.value)}
                className="mt-2 h-12 w-full border border-hairline bg-ivory px-3 text-sm text-ink"
              />
            </label>
            <label className="block text-[11px] tracking-[0.16em] uppercase text-moss">
              Check-out
              <input
                type="date"
                required
                value={checkOut}
                onChange={(event) => setCheckOut(event.target.value)}
                className="mt-2 h-12 w-full border border-hairline bg-ivory px-3 text-sm text-ink"
              />
            </label>
            <label className="block text-[11px] tracking-[0.16em] uppercase text-moss">
              Adults
              <select
                value={adults}
                onChange={(event) => setAdults(event.target.value)}
                className="mt-2 h-12 w-full border border-hairline bg-ivory px-3 text-sm text-ink"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10, 15].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-[11px] tracking-[0.16em] uppercase text-moss">
              Stay type
              <select
                value={room}
                onChange={(event) => setRoom(event.target.value)}
                className="mt-2 h-12 w-full border border-hairline bg-ivory px-3 text-sm text-ink"
              >
                {rooms.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-8 flex justify-center">
            <Button type="submit">Continue inquiry</Button>
          </div>
        </form>
      </Container>
    </section>
  );
}
