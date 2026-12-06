import { cn } from "@/lib/utils";

// Eight cells around a 3x3 ring, lit one after another, like a bitmap busy cursor.
const CELLS = [
  [0, 0],
  [1, 0],
  [2, 0],
  [2, 1],
  [2, 2],
  [1, 2],
  [0, 2],
  [0, 1],
] as const;

type PixelSpinnerProps = {
  size?: number;
  className?: string;
};

export function PixelSpinner({ size = 16, className }: PixelSpinnerProps) {
  return (
    <svg
      viewBox="0 0 3 3"
      width={size}
      height={size}
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      {CELLS.map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={1}
          height={1}
          className="animate-[px-chase_800ms_linear_infinite] motion-reduce:animate-none"
          style={{ animationDelay: `${i * 100 - 800}ms`, opacity: 0.2 }}
        />
      ))}
    </svg>
  );
}
