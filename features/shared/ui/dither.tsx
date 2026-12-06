import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type DitherLevel = 2 | 4 | 6 | 8 | 10 | 12 | 14;

const LEVELS: DitherLevel[] = [2, 4, 6, 8, 10, 12, 14];

type DitherProps = {
  /** Pixels on, out of 16 (4x4 Bayer matrix). */
  level: DitherLevel;
  /** Size of one dither pixel in CSS px. Whole numbers stay crisp. */
  cell?: number;
  className?: string;
};

/**
 * A 1-bit dither field in currentColor. Monochrome pixel art made its grays
 * this way; Velour uses it for texture and for locked/pending states.
 */
export function Dither({ level, cell = 2, className }: DitherProps) {
  const style = {
    maskImage: `var(--dither-${level})`,
    WebkitMaskImage: `var(--dither-${level})`,
    maskSize: `${cell * 4}px ${cell * 4}px`,
    WebkitMaskSize: `${cell * 4}px ${cell * 4}px`,
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      className={cn("bg-current", className)}
      style={style}
    />
  );
}

type DitherRampProps = {
  /** Which edge is densest. */
  dense?: "top" | "bottom";
  /** Number of bands, 2 to 7. */
  steps?: number;
  cell?: number;
  className?: string;
};

/** A stepped fade from dense to sparse, built from whole dither bands (no gradients). */
export function DitherRamp({
  dense = "bottom",
  steps = 5,
  cell = 2,
  className,
}: DitherRampProps) {
  const count = Math.min(7, Math.max(2, steps));
  // Evenly spaced levels from sparsest to densest, always including both ends.
  const picked = Array.from(
    { length: count },
    (_, i) => LEVELS[Math.round((i * (LEVELS.length - 1)) / (count - 1))],
  );
  const ordered = dense === "bottom" ? picked : [...picked].reverse();

  return (
    <div aria-hidden="true" className={cn("flex flex-col", className)}>
      {ordered.map((level) => (
        <Dither key={level} level={level} cell={cell} className="flex-1" />
      ))}
    </div>
  );
}
