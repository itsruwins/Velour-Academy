import { cn } from "@/lib/utils";
import { Mascot } from "./mascot";

type WordmarkProps = {
  size?: "sm" | "md" | "lg";
  /** Hide the cat when the mascot already appears large on the same screen. */
  withMascot?: boolean;
  className?: string;
};

// Pixel text sizes stay on 4px steps so the glyph grid lands on whole pixels.
const sizes = {
  sm: { text: "text-base", cat: 16, gap: "gap-2" },
  md: { text: "text-xl", cat: 20, gap: "gap-2.5" },
  lg: { text: "text-pixel-sm", cat: 32, gap: "gap-3" },
} as const;

export function Wordmark({
  size = "md",
  withMascot = true,
  className,
}: WordmarkProps) {
  const s = sizes[size];

  return (
    <span className={cn("inline-flex items-center text-ink", s.gap, className)}>
      {withMascot ? <Mascot size={s.cat} /> : null}
      <span className={cn("font-pixel uppercase leading-none", s.text)}>
        Velour
      </span>
    </span>
  );
}
