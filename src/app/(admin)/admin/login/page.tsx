"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { LeafShadow } from "@/components/ui/LeafShadow";
import { staffEase } from "@/lib/motion";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const baseField =
  "mt-2 h-12 w-full border bg-ivory px-3 text-sm text-ink transition-colors duration-200 focus:border-leaf";

const shake = {
  x: [0, -6, 6, -4, 4, -2, 2, 0],
  transition: { duration: 0.4, ease: staffEase },
};

export default function AdminLoginPage() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [badFields, setBadFields] = useState<Set<"email" | "password">>(new Set());
  const [shakeKey, setShakeKey] = useState(0);
  const configured = isSupabaseConfigured();

  function showError(msg: string, fields: ("email" | "password")[]) {
    setError(msg);
    setBadFields(new Set(fields));
    setShakeKey((k) => k + 1);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setBadFields(new Set());

    if (!configured) {
      showError("Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env", []);
      return;
    }

    if (!email.trim() || !password) {
      showError("Please fill in all fields.", [
        ...(!email.trim() ? (["email"] as const) : []),
        ...(!password ? (["password"] as const) : []),
      ]);
      return;
    }

    if (!EMAIL_RE.test(email)) {
      showError("Please enter a valid email address.", ["email"]);
      return;
    }

    if (password.length < 6) {
      showError("Password must be at least 6 characters.", ["password"]);
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { error: signError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (signError) {
      showError("Invalid email or password.", ["email", "password"]);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  function fieldClass(name: "email" | "password") {
    return `${baseField} ${badFields.has(name) ? "border-red-500" : "border-hairline"}`;
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ivory px-6">
      <LeafShadow className="right-[-80px] top-10 h-[480px] w-[400px]" />
      <motion.form
        key={shakeKey}
        animate={shakeKey > 0 && !reduce ? shake : {}}
        onSubmit={onSubmit}
        className="relative w-full max-w-md border border-hairline bg-paper p-10 shadow-[0_16px_40px_rgba(28,58,46,0.06)]"
      >
        <p className="eyebrow">Staff</p>
        <h1 className="mt-3 font-display text-4xl text-forest">Sign in</h1>
        <p className="mt-2 text-sm text-ink/65">Inquiries and content — no public header.</p>
        <label className="mt-8 block text-[11px] tracking-[0.16em] uppercase text-moss">
          Email
          <input
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass("email")}
          />
        </label>
        <label className="mt-4 block text-[11px] tracking-[0.16em] uppercase text-moss">
          Password
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={fieldClass("password")}
          />
        </label>
        <AnimatePresence>
          {error ? (
            <motion.p
              key={error}
              initial={reduce ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: staffEase }}
              className="mt-4 text-sm text-red-800"
            >
              {error}
            </motion.p>
          ) : null}
        </AnimatePresence>
        <div className="mt-8">
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </div>
      </motion.form>
    </div>
  );
}
