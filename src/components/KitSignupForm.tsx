"use client";
import { useState } from "react";
import Link from "next/link";
import { trackAction } from "@/lib/analytics";
import type { SignupSource } from "@/lib/signup";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

export function KitSignupForm({ source, cta = "Email me when it's ready" }: { source: SignupSource; cta?: string }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/kit-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent, source, website }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) return setState({ kind: "error", message: data.error ?? "Something went wrong. Try again." });
      trackAction("kit_signup", "kit");
      setState({ kind: "done" });
    } catch {
      setState({ kind: "error", message: "Couldn't reach the server. Check your connection and try again." });
    }
  }

  if (state.kind === "done") {
    return <p className="kit-signup-done" role="status"><strong>You&apos;re on the list.</strong> Check your inbox for a confirmation email.</p>;
  }
  return (
    <form className="kit-signup" onSubmit={submit} noValidate>
      <label className="kit-signup-email">
        Email address
        <input type="email" required autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.co.za" />
      </label>
      <label className="kit-signup-hp" aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </label>
      <label className="kit-signup-consent">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>Email me when the kit is ready, plus a few SA crypto tax reminders. Unsubscribe any time. See the <Link href="/privacy">privacy notice</Link>.</span>
      </label>
      <button className="kit-secondary-button" type="submit" disabled={state.kind === "sending" || !consent || !email.trim()}>
        {state.kind === "sending" ? "Signing you up..." : cta}
      </button>
      {state.kind === "error" && <p role="alert" className="kit-signup-error">{state.message}</p>}
    </form>
  );
}
