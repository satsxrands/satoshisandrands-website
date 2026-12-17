// Emails us when the live site logs an error. Vercel keeps logs but tells nobody.
// The same file lives in tunelo-nextjs (lib) and satoshisandrands-website (src/lib).
// No imports on purpose: instrumentation.ts passes in how to send and how to keep
// the request alive, so this file can be tested on its own.

export interface ErrorMail {
  subject: string;
  text: string;
  /** Same error in the same hour gives the same key, so Resend drops repeats from other instances. */
  key: string;
}

interface Options {
  site: string;
  send: (mail: ErrorMail) => Promise<unknown>;
  /** Keeps a serverless function running until the mail is out. May throw outside a request. */
  keepAlive?: (work: Promise<unknown>) => void;
  now?: () => number;
}

const HOUR_MS = 3_600_000;
export const MAX_MAILS_PER_HOUR = 5;

/** Error text can quote an address, a phone number, a message id or a key. None of it is mailed. */
export function redact(text: string): string {
  return text
    // A Prisma validation error prints the record it was saving, customer text included.
    .replace(/(Invalid `[^`]*` invocation[^{]*)(?:\{[\s\S]*\}|\{[\s\S]*$)/, "$1{...}")
    .replace(/\b[a-z][a-z0-9+.-]*:\/\/[^\s/@]+@\S+/gi, "[url with login]")
    .replace(/(https?:\/\/[^\s?"'<>]+)\?[^\s"'<>]*/gi, "$1?[query]")
    .replace(/\bBearer\s+\S+/gi, "Bearer [token]")
    .replace(/[^\s@<>"'(),:;]+@[^\s@<>"'(),:;]+/g, "[email]")
    .replace(/\b(?:sk|pk|re|rk|whsec|ghp|xox[abp])[-_][\w-]{6,}/gi, "[key]")
    .replace(/[A-Za-z0-9+/_=-]{32,}/g, "[long value]")
    .replace(/\+?\d(?:[\s().-]?\d){6,}/g, "[number]");
}

/** Strings and errors only. Any other value could be a customer's message, so only its kind is kept. */
function describe(value: unknown): string {
  if (value instanceof Error) return `${value.name}: ${value.message}`;
  if (typeof value === "string") return value;
  if (value === null || ["undefined", "number", "boolean"].includes(typeof value)) return String(value);
  return "[object]";
}

export function createErrorReporter({ site, send, keepAlive, now = Date.now }: Options) {
  let hour = -1;
  let sent = new Set<string>();

  function report(args: unknown[], where?: string): void {
    try {
      const error = args.find((a): a is Error => a instanceof Error);
      const message = redact(args.map(describe).join(" ")).trim().slice(0, 1000) || "(no message)";
      // The framework logs an uncaught error again after we are told about it, so
      // an Error is recognised by its own name and message, not the words around it.
      const signature = (error ? redact(describe(error)) : message).replace(/\d+/g, "0").slice(0, 160);

      const thisHour = Math.floor(now() / HOUR_MS);
      if (thisHour !== hour) {
        hour = thisHour;
        sent = new Set();
      }
      if (sent.has(signature) || sent.size >= MAX_MAILS_PER_HOUR) return;
      sent.add(signature);

      // Only the code locations that follow the message, so they can stay readable:
      // the message itself is also in the stack, and may hold personal details.
      const stack = error?.stack ?? "";
      const end = error ? stack.indexOf(error.message) : -1;
      const frames = end < 0 ? "" : stack.slice(end + error!.message.length).split("\n").filter((l) => /^\s+at /.test(l)).slice(0, 6).join("\n");
      const text = [
        `An error was logged on ${site}.`,
        "",
        message,
        ...(where ? ["", `Where: ${redact(where.split("?")[0])}`] : []),
        ...(frames ? ["", frames] : []),
        "",
        `The same error is mailed once an hour, and at most ${MAX_MAILS_PER_HOUR} different ones. Full logs: Vercel, project logs.`,
      ].join("\n");
      const key = `site-error/${site}/${thisHour}/${signature.replace(/[^a-z0-9]+/gi, "-")}`.slice(0, 250);

      // A failed mail is dropped. Logging it would come straight back here.
      const work = Promise.resolve()
        .then(() => send({ subject: `[${site} error] ${message.replace(/\s+/g, " ").slice(0, 90)}`, text, key }))
        .catch(() => undefined);
      try {
        keepAlive?.(work);
      } catch {
        // Not inside a request: the mail is already on its way.
      }
    } catch {
      // Reporting must never break the page that had the error.
    }
  }

  /** Replaces console.error with one that logs exactly as before and also reports. */
  function watch(target: { error: (...args: unknown[]) => void }): void {
    const original = target.error;
    target.error = (...args: unknown[]) => {
      original.apply(target, args);
      report(args);
    };
  }

  return { report, watch };
}
