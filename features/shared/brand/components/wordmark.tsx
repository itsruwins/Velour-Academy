import { cn } from "@/lib/utils";
import { Mascot } from "./mascot";

type WordmarkProps = {
  size?: "sm" | "md" | "lg";
  /** Hide the cat when the mascot already appears large on the same screen. */
  withMascot?: boolean;
  className?: string;
};

// The name is set a step larger than the cat, since lowercase letters sit
// smaller than the cat's full pixel height.
const sizes = {
  sm: { text: "text-base", cat: 16, gap: "gap-1.5" },
  md: { text: "text-xl", cat: 20, gap: "gap-2" },
  lg: { text: "text-display-sm", cat: 32, gap: "gap-3" },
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
      <span
        className={cn(
          "font-display leading-none font-extrabold tracking-[-0.03em]",
          s.text,
        )}
      >
        Velour
      </span>
    </span>
  );
}
