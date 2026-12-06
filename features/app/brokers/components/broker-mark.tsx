import Image from "next/image";
import { cn } from "@/lib/utils";
import { BROKER_NAMES, type BrokerId } from "../model";

// Each broker's own mark, from its official site (public/brokers). Shown on the
// tile colour the broker uses for its app icon, so the marks stay true to brand.
// inset: the mark's margin inside its tile, as a share of the tile's size.
const MARKS: Record<BrokerId, { src: string; tile: string; inset: number }> = {
  errante: { src: "/brokers/errante.svg", tile: "bg-white", inset: 0.14 },
  fpg: { src: "/brokers/fpg.png", tile: "bg-white", inset: 0.16 },
  bitunix: { src: "/brokers/bitunix.svg", tile: "bg-black", inset: 0.22 },
};

export function BrokerMark({
  broker,
  size = 40,
  className,
}: {
  broker: BrokerId;
  size?: number;
  className?: string;
}) {
  const mark = MARKS[broker];
  return (
    <span
      className={cn(
        "block shrink-0 overflow-hidden rounded-[22%] ring-1 ring-black/10 ring-inset",
        mark.tile,
        className,
      )}
      // Padding in px: a percentage would be measured against the parent.
      style={{
        width: size,
        height: size,
        padding: Math.round(size * mark.inset),
      }}
    >
      <Image
        src={mark.src}
        alt={`${BROKER_NAMES[broker]} logo`}
        width={size}
        height={size}
        unoptimized
        loading="eager"
        className="block size-full object-contain"
      />
    </span>
  );
}
