"use client";
import { useState } from "react";
import Link from "next/link";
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
      setState({ kind: "done" });
    } catch {
      setState({ kind: "error", message: "Couldn't reach the server. Check your connection and try again." });
    }
  }

  return (
    <div className="kit-signup-wrap">
      {state.kind !== "done" && (
        <form className="kit-signup" onSubmit={submit} noValidate>
          <label className="kit-signup-email">
            Email address
            <input type="email" required autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.co.za" />
          </label>
          <div className="kit-signup-hp" aria-hidden="true" inert>
            <label>
              Website
              <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>
          </div>
          <label className="kit-signup-consent">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>Email me when the kit is ready, plus a few SA crypto tax reminders. Unsubscribe any time. See the <Link href="/privacy">privacy notice</Link>.</span>
          </label>
          <button className="kit-secondary-button" type="submit" disabled={state.kind === "sending" || !consent || !email.trim()}>
            {state.kind === "sending" ? "Sending..." : cta}
          </button>
        </form>
      )}
      <p role="status" aria-live="polite" className={state.kind === "done" ? "kit-signup-done" : state.kind === "error" ? "kit-signup-error" : "kit-signup-live"}>
        {state.kind === "done" && <><strong>Check your inbox.</strong> We&apos;ve sent you a link: press Confirm on that page to join the list.</>}
        {state.kind === "error" && state.message}
      </p>
    </div>
  );
}
