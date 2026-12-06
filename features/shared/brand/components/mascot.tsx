import { cn } from "@/lib/utils";

// Traced from the supplied velour-logo.jpg on its own 29 x 32 pixel grid.
// Each subpath is one horizontal run of pixels; the eyes are the gaps on rows 11-13.
const CAT_PATH =
  "M6 0h3v1h-3zM6 1h3v1h-3zM6 2h4v1h-4zM6 3h4v1h-4zM14 3h3v1h-3zM6 4h4v1h-4zM13 4h5v1h-5zM23 4h3v1h-3zM6 5h4v1h-4zM13 5h5v1h-5zM22 5h4v1h-4zM6 6h5v1h-5zM12 6h14v1h-14zM6 7h5v1h-5zM12 7h14v1h-14zM6 8h5v1h-5zM12 8h14v1h-14zM6 9h5v1h-5zM12 9h14v1h-14zM6 10h20v1h-20zM5 11h13v1h-13zM19 11h4v1h-4zM24 11h3v1h-3zM4 12h14v1h-14zM19 12h4v1h-4zM24 12h3v1h-3zM4 13h14v1h-14zM19 13h4v1h-4zM24 13h3v1h-3zM3 14h24v1h-24zM3 15h24v1h-24zM2 16h25v1h-25zM2 17h25v1h-25zM2 18h24v1h-24zM2 19h23v1h-23zM1 20h25v1h-25zM1 21h25v1h-25zM1 22h26v1h-26zM0 23h6v1h-6zM7 23h20v1h-20zM0 24h5v1h-5zM9 24h19v1h-19zM0 25h5v1h-5zM10 25h9v1h-9zM22 25h6v1h-6zM0 26h4v1h-4zM10 26h6v1h-6zM23 26h6v1h-6zM0 27h4v1h-4zM10 27h6v1h-6zM24 27h5v1h-5zM1 28h2v1h-2zM10 28h5v1h-5zM26 28h2v1h-2zM10 29h5v1h-5zM10 30h5v1h-5zM11 31h3v1h-3z";

export const MASCOT_GRID = { width: 29, height: 32 } as const;

type MascotProps = {
  /** Rendered height in px. Multiples of 32 keep every pixel square and sharp. */
  size?: number;
  /** Accessible name. Omit when the mascot sits next to text that already names Velour. */
  label?: string;
  className?: string;
  /** Closes the eyes briefly every few seconds. Off under reduced motion. */
  blink?: boolean;
};

// The two eye gaps (columns 18 and 23, rows 11-13), filled in to close the eyes.
const EYELIDS = "M18 11h1v3h-1zM23 11h1v3h-1z";

export function Mascot({
  size = 32,
  label,
  className,
  blink = false,
}: MascotProps) {
  const width = (size * MASCOT_GRID.width) / MASCOT_GRID.height;

  return (
    <svg
      viewBox={`0 0 ${MASCOT_GRID.width} ${MASCOT_GRID.height}`}
      width={width}
      height={size}
      fill="currentColor"
      shapeRendering="crispEdges"
      className={cn("shrink-0", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path d={CAT_PATH} />
      {blink ? (
        <path
          d={EYELIDS}
          className="opacity-0 motion-safe:animate-[px-blink_7s_linear_infinite]"
        />
      ) : null}
    </svg>
  );
}
