import type { ReactNode } from "react";
import { Badge } from "@/features/shared/ui/badge";
import { PixelLock } from "@/features/shared/ui/pixel-icon";
import { LedgerSection } from "./ledger-section";

type Row = { name: string; description: string; access: ReactNode };

const rows: Row[] = [
  {
    name: "Library",
    description:
      "Market lessons, guides, cheat sheets and notes, from reading a candle to understanding CPI, PCE and NFP.",
    access: <Badge>Free for members</Badge>,
  },
  {
    name: "Premium",
    description: "More of the library, for one payment. Nothing to renew.",
    access: (
      <Badge tone="dither">
        <PixelLock />
        One-time payment
      </Badge>
    ),
  },
  {
    name: "Discord",
    description:
      "Daily conversations, shared trade setups and market perspectives, with a community that has your back.",
    access: <Badge>On Discord</Badge>,
  },
];

export function InsideSection() {
  return (
    <LedgerSection id="inside" title="What members get">
      <ul className="divide-y divide-line border-y border-line">
        {rows.map((row) => (
          <li
            key={row.name}
            className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 py-6 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline"
          >
            <h3 className="text-xl font-semibold">{row.name}</h3>
            <p className="col-span-2 row-start-2 max-w-[36rem] text-base text-ink-2 sm:col-span-1 sm:row-start-auto">
              {row.description}
            </p>
            <div className="col-start-2 row-start-1 justify-self-end sm:col-start-auto sm:row-start-auto">
              {row.access}
            </div>
          </li>
        ))}
      </ul>
    </LedgerSection>
  );
}
