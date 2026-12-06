import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Loading placeholder. Match the size of the content it stands in for. */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-sm bg-raised motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}
