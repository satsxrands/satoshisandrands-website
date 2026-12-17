import type { Instrumentation } from "next";
import { after } from "next/server";
import { createErrorReporter } from "@/lib/error-reporter";

// Every console.error and every uncaught server error on the live site is mailed
// to us (lib/error-reporter.ts: once an hour per error, personal details removed).
// The sender is a noreply address so our own mail robots leave these alone.
const live = () => process.env.VERCEL_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build" && !!process.env.RESEND_API_KEY;

const reporter = createErrorReporter({
  site: "satoshisandrands.com",
  keepAlive: (work) => after(() => work),
  send: ({ subject, text, key }) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": key,
      },
      body: JSON.stringify({ from: "Site errors <noreply@go.tunelo.co.za>", to: ["hello@tunelo.co.za"], subject, text }),
      signal: AbortSignal.timeout(8000),
    }),
});

export function register() {
  if (live()) reporter.watch(console);
}

export const onRequestError: Instrumentation.onRequestError = (error, request) => {
  if (live()) reporter.report([error], `${request.method} ${request.path}`);
};
