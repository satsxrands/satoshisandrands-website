// The tax tool marks, drawn from the shared line-icon set so every icon on the site has the
// same stroke and weight. Each takes its tool's brand colour.
import { CalculatorIcon, ChartIcon, NewspaperIcon, ReportCheckIcon, ScaleIcon } from "@/components/icons/LineIcons";

type Props = { size?: number };

export function CgtIcon({ size = 32 }: Props) {
  return <CalculatorIcon size={size} color="#F5A623" />;
}

export function ClassifierIcon({ size = 32 }: Props) {
  return <ScaleIcon size={size} color="#06D6A0" />;
}

export function NewsIcon({ size = 32 }: Props) {
  return <NewspaperIcon size={size} color="#F5A623" />;
}

export function CarfIcon({ size = 32 }: Props) {
  return <ReportCheckIcon size={size} color="#EF233C" />;
}

export function MarketIcon({ size = 32 }: Props) {
  return <ChartIcon size={size} color="#627EEA" />;
}
