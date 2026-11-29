// One line-icon set for the whole site: 24 grid, 1.75 stroke, round joins, a single colour,
// no fills and no faded layers. Used in place of emoji (which render differently on every
// device and break the house style) and for the tax tool marks.
import type { ReactNode } from "react";

type IconProps = { size?: number; color?: string; title?: string };

function Line({ size = 24, color = "currentColor", title, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      style={{ display: "block", flexShrink: 0 }}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/** Investor or trader: a balance scale. */
export function ScaleIcon(p: IconProps) {
  return (
    <Line {...p}>
      <path d="M12 4v16" />
      <path d="M8 20h8" />
      <path d="M5 7h14" />
      <path d="M12 4.5 10.5 7M12 4.5 13.5 7" />
      <path d="M5 7 2.5 13a2.5 2.5 0 0 0 5 0L5 7Z" />
      <path d="M19 7l-2.5 6a2.5 2.5 0 0 0 5 0L19 7Z" />
    </Line>
  );
}

/** Capital gains calculator: a calculator with a display line. */
export function CalculatorIcon(p: IconProps) {
  return (
    <Line {...p}>
      <rect x="5" y="2.5" width="14" height="19" rx="2.5" />
      <path d="M8.5 6.5h7" />
      <path d="M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M8.5 18h.01M12 18h.01" strokeWidth={2.25} />
      <path d="M15.5 14.5v3.5" />
    </Line>
  );
}

/** CARF reporting check: a page with a check mark. */
export function ReportCheckIcon(p: IconProps) {
  return (
    <Line {...p}>
      <path d="M14 2.5H7a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.5L14 2.5Z" />
      <path d="M14 2.5v5h5" />
      <path d="m9 14.5 2 2 4-4.5" />
    </Line>
  );
}

/** News: a folded paper. */
export function NewspaperIcon(p: IconProps) {
  return (
    <Line {...p}>
      <path d="M4 5.5h12v13a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2v-13Z" />
      <path d="M16 9h3a1 1 0 0 1 1 1v8.5a2 2 0 0 1-4 0" />
      <path d="M7.5 9h5M7.5 12.5h5M7.5 16h3" />
    </Line>
  );
}

/** Dictionary: an open book. */
export function BookIcon(p: IconProps) {
  return (
    <Line {...p}>
      <path d="M12 6.5c-1.8-1.4-4.3-2-8-2v13c3.7 0 6.2.6 8 2 1.8-1.4 4.3-2 8-2v-13c-3.7 0-6.2.6-8 2Z" />
      <path d="M12 6.5v13" />
    </Line>
  );
}

/** General information note. */
export function InfoIcon(p: IconProps) {
  return (
    <Line {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5" />
      <path d="M12 7.5h.01" strokeWidth={2.5} />
    </Line>
  );
}

/** Caution note. */
export function AlertIcon(p: IconProps) {
  return (
    <Line {...p}>
      <path d="M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4.5" />
      <path d="M12 17h.01" strokeWidth={2.5} />
    </Line>
  );
}

export function CheckIcon(p: IconProps) {
  return (
    <Line {...p}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Line>
  );
}

/** Mixed result: a level line between the two ends. */
export function BalanceIcon(p: IconProps) {
  return (
    <Line {...p}>
      <path d="M4 12h16" />
      <path d="M8 8l-4 4 4 4M16 8l4 4-4 4" />
    </Line>
  );
}

/** Activity / trading frequency. */
export function PulseIcon(p: IconProps) {
  return (
    <Line {...p}>
      <path d="M3 12h4l2.5-6 5 12 2.5-6h4" />
    </Line>
  );
}

export function ChatIcon(p: IconProps) {
  return (
    <Line {...p}>
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.3A8.5 8.5 0 1 1 20.5 11.5Z" />
    </Line>
  );
}

export function LinkIcon(p: IconProps) {
  return (
    <Line {...p}>
      <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
      <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
    </Line>
  );
}

/** Live prices: a rising line on axes. */
export function ChartIcon(p: IconProps) {
  return (
    <Line {...p}>
      <path d="M3.5 3.5v17h17" />
      <path d="m7 15 4-4.5 3 3 5.5-6.5" />
      <path d="M15.5 7h4v4" />
    </Line>
  );
}
