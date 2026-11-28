"use client";
import { trackAction } from "@/lib/analytics";

export function PreorderButton({ href, label }: { href: string; label: string }) {
  return (
    <a className="kit-primary-button" href={href} rel="noopener" onClick={() => trackAction("kit_preorder", "kit")}>
      {label}
    </a>
  );
}
