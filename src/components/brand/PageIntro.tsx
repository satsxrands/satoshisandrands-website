import type { ReactNode } from "react";
import { NdebelePattern } from "./NdebelePattern";

/** A quiet version of the homepage identity for reading and tool pages. */
export function PageIntro({children,eyebrow}:{children:ReactNode;eyebrow:string}) {
  return <header className="brand-page-intro">
    <div className="brand-intro-pattern"><NdebelePattern opacity={0.18}/></div>
    <div className="brand-intro-content">
      <div className="brand-eyebrow"><svg aria-hidden="true" width="35" height="12" viewBox="0 0 35 12"><path d="M0 6 6 0 12 6 6 12Z" fill="var(--gold)"/><path d="M12 6 18 0 24 6 18 12Z" fill="var(--accent-orange)"/><path d="M24 6 30 0 36 6 30 12Z" fill="var(--red)"/></svg><span>{eyebrow}</span></div>
      {children}
    </div>
  </header>;
}
