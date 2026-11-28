"use client";
import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { trackAction } from "@/lib/analytics";

type State = "idle" | "sending" | "done" | "error";
const readToken = () => new URLSearchParams(window.location.hash.slice(1)).get("t") ?? "";
const noSubscribe = () => () => {};

export function ConfirmSignup() {
  // The token travels in the URL fragment, which browsers never send to the server.
  const token = useSyncExternalStore(noSubscribe, readToken, () => "");
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function confirm() {
    setState("sending");
    try {
      const res = await fetch("/api/kit-confirm", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token }) });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setMessage(data.error ?? "Something went wrong. Try again.");
        return setState("error");
      }
      trackAction("kit_signup", "kit");
      setMessage("You're on the list. We'll email you when the kit is ready.");
      setState("done");
    } catch {
      setMessage("Couldn't reach the server. Check your connection and try again.");
      setState("error");
    }
  }

  return (
    <>
      {state !== "done" && (
        token ? (
          <>
            <p>Press the button to join the SARS-ready crypto kit list.</p>
            <button type="button" onClick={confirm} disabled={state === "sending"}>
              {state === "sending" ? "Confirming..." : "Confirm my email"}
            </button>
          </>
        ) : (
          <p>
            This link is incomplete. Open the link from your confirmation email again, or <Link href="/crypto-tax-kit">sign up again</Link>.
          </p>
        )
      )}
      <p role="status" aria-live="polite">{state === "done" || state === "error" ? message : ""}</p>
      {state === "done" && <p><Link href="/crypto-tax-kit">Back to the kit →</Link></p>}
    </>
  );
}
