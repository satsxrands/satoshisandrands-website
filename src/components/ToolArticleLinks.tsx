import Link from "next/link";
import { articleLinksFor } from "@/lib/seo/tool-article-links";

/**
 * Server-rendered reading block beneath a calculator.
 *
 * The tool pages are client components and were 145-155 words each, linking
 * nothing but each other — while the 631-word article that works a CGT example
 * through the 2026/27 brackets sat one URL away, unreachable from the
 * calculator it explains. This renders from a layout so the links are in the
 * HTML unconditionally rather than depending on the calculator's own render.
 */
export function ToolArticleLinks({ toolPath }: { toolPath: string }) {
  const links = articleLinksFor(toolPath);
  if (links.length === 0) return null;

  return (
    <section
      aria-labelledby="tool-reading"
      style={{
        maxWidth: 860,
        margin: "0 auto",
        padding: "8px 20px 56px",
      }}
    >
      <h2
        id="tool-reading"
        style={{
          fontFamily: "var(--font-bebas), sans-serif",
          fontSize: 24,
          letterSpacing: "0.04em",
          color: "var(--white)",
          margin: "0 0 6px",
        }}
      >
        Read this before you file
      </h2>
      <p
        style={{
          fontFamily: "var(--font-nunito), sans-serif",
          fontSize: 14,
          color: "#9A927F",
          margin: "0 0 18px",
        }}
      >
        The rules behind the numbers above, in plain English.
      </p>

      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              style={{
                display: "block",
                padding: "14px 16px",
                minHeight: 48,
                border: "1px solid rgba(245,166,35,0.22)",
                borderRadius: 4,
                textDecoration: "none",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              <span
                style={{
                  display: "block",
                  fontFamily: "var(--font-nunito), sans-serif",
                  fontSize: 15,
                  fontWeight: 800,
                  color: "var(--gold)",
                  lineHeight: 1.35,
                }}
              >
                {l.title}
              </span>
              <span
                style={{
                  display: "block",
                  fontFamily: "var(--font-nunito), sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#C8C0B0",
                  lineHeight: 1.6,
                  marginTop: 4,
                }}
              >
                {l.excerpt}
              </span>
              <span
                style={{
                  display: "block",
                  fontFamily: "var(--font-space-mono), monospace",
                  fontSize: 11,
                  color: "#7A7568",
                  marginTop: 6,
                }}
              >
                {l.readTime} min read
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
