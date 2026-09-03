"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { LeafShadow } from "@/components/ui/LeafShadow";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const configured = isSupabaseConfigured();

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!configured) {
      setError("Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env");
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const { error: signError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (signError) {
      setError("Wrong email or password.");
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ivory px-6">
      <LeafShadow className="right-[-80px] top-10 h-[480px] w-[400px]" />
      <form onSubmit={onSubmit} className="relative w-full max-w-md border border-hairline bg-paper p-10">
        <p className="eyebrow">Staff</p>
        <h1 className="mt-3 font-display text-4xl text-forest">Sign in</h1>
        <p className="mt-2 text-sm text-ink/65">The Greenery admin — inquiries and content.</p>
        <label className="mt-8 block text-[11px] tracking-[0.16em] uppercase text-moss">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 h-12 w-full border border-hairline bg-ivory px-3 text-sm"
          />
        </label>
        <label className="mt-4 block text-[11px] tracking-[0.16em] uppercase text-moss">
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 h-12 w-full border border-hairline bg-ivory px-3 text-sm"
          />
        </label>
        {error ? <p className="mt-4 text-sm text-red-800">{error}</p> : null}
        <div className="mt-8">
          <Button type="submit" className="w-full">
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </div>
      </form>
    </div>
  );
}
