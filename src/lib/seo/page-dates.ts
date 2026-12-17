// Real last-change dates for hand-written pages, taken from the last commit
// that changed each page. Update an entry in the same commit that changes the
// page; leave a page out if its date is unknown.
export const PAGE_DATES: Record<string, string> = {
  "/": "2026-11-30",
  "/tax-tools": "2026-12-02",
  "/tax-tools/cgt": "2026-12-02",
  "/tax-tools/classifier": "2026-12-02",
  "/tax-tools/carf": "2026-12-02",
  "/crypto-tax-kit": "2026-12-02",
  "/learn/glossary": "2026-11-29",
  "/about": "2026-11-28",
  "/contact": "2026-11-28",
  "/privacy": "2026-11-28",
  "/terms": "2026-12-17",
  "/methodology": "2026-11-28",
  "/series/coffee-x-crypto": "2026-11-29",
};

export function pageDate(path: string): Date | undefined {
  const d = PAGE_DATES[path];
  return d ? new Date(d) : undefined;
}
