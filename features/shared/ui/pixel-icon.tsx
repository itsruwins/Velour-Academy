import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Small icons drawn on a 9 x 9 pixel grid, for places where the pixel world
 * speaks directly (calls to action, disclosure rows). Everything else uses Lucide.
 */
function PixelIcon({ className, children, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 9 9"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
}

export function PixelArrowRight(props: ComponentProps<"svg">) {
  return (
    <PixelIcon {...props}>
      <path d="M1 4h6v1H1zM5 2h1v1H5zM6 3h1v1H6zM7 4h1v1H7zM6 5h1v1H6zM5 6h1v1H5z" />
    </PixelIcon>
  );
}

/** Drawn on a 7 x 7 grid so it lands on 2px blocks at the badge's 14px icon size. */
export function PixelLock(props: ComponentProps<"svg">) {
  return (
    <PixelIcon viewBox="0 0 7 7" {...props}>
      <path d="M2 0h3v1H2zM1 1h1v2H1zM5 1h1v2H5zM0 3h7v1H0zM0 4h3v2H0zM4 4h3v2H4zM0 6h7v1H0z" />
    </PixelIcon>
  );
}

export function PixelPlus(props: ComponentProps<"svg">) {
  return (
    <PixelIcon {...props}>
      <path d="M4 1h1v7H4zM1 4h7v1H1z" />
    </PixelIcon>
  );
}

export function PixelMinus(props: ComponentProps<"svg">) {
  return (
    <PixelIcon {...props}>
      <path d="M1 4h7v1H1z" />
    </PixelIcon>
  );
}

export function PixelSun(props: ComponentProps<"svg">) {
  return (
    <PixelIcon {...props}>
      <path d="M3 3h3v3H3zM4 0h1v2H4zM4 7h1v2H4zM0 4h2v1H0zM7 4h2v1H7zM1 1h1v1H1zM7 1h1v1H7zM1 7h1v1H1zM7 7h1v1H7z" />
    </PixelIcon>
  );
}

export function PixelMoon(props: ComponentProps<"svg">) {
  return (
    <PixelIcon {...props}>
      <path d="M3 0h3v1H3zM2 1h2v1H2zM1 2h2v3H1zM1 5h3v1H1zM7 5h1v1H7zM2 6h6v1H2zM3 7h4v1H3z" />
    </PixelIcon>
  );
}
