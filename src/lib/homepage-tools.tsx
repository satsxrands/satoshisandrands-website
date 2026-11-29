import type { ReactNode } from "react";
import { ClassifierIcon, CarfIcon, MarketIcon, NewsIcon } from "@/components/TaxToolIcons";

export type HomepageTool = {
  href: string;
  icon: ReactNode;
  accent: string;
  title: string;
  desc: string;
};

export const homepageTools: HomepageTool[] = [
  {
    href: "/tax-tools/classifier",
    icon: <ClassifierIcon size={32} />,
    accent: "var(--green)",
    title: "TRADER CLASSIFIER",
    desc: "Explore capital versus revenue indicators.",
  },
  {
    href: "/tax-tools/carf",
    icon: <CarfIcon size={32} />,
    accent: "var(--red)",
    title: "CARF CHECKER",
    desc: "Review crypto records and CARF reporting dates.",
  },
  {
    href: "/market",
    icon: <MarketIcon size={32} />,
    accent: "var(--accent-blue)",
    title: "LIVE MARKET DATA",
    desc: "BTC/ZAR, ETH/ZAR, SOL, live every 60 sec.",
  },
  {
    href: "/news",
    icon: <NewsIcon size={32} />,
    accent: "var(--gold)",
    title: "SA CRYPTO NEWS",
    desc: "Source headlines, refreshed every 15 min.",
  },
];
