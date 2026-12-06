import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Status tags. In the black-and-white draft, meaning comes from fill style and
 * an icon, never from color: solid = confirmed (Verified, Premium), outline =
 * neutral (Free, Draft), dither = waiting or locked (Pending, Locked).
 */
export const badgeVariants = cva(
  "inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-sm px-2 text-[13px] font-medium [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        outline: "border border-line-strong text-ink-2",
        solid: "bg-ink text-canvas",
        dither: "relative isolate border border-line-strong text-ink",
      },
    },
    defaultVariants: { tone: "outline" },
  },
);

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, tone, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone }), className)} {...props}>
      {tone === "dither" ? (
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 rounded-[inherit] bg-ink/25 [mask-image:var(--dither-4)] [mask-size:calc(var(--px)*4)]"
        />
      ) : null}
      {children}
    </span>
  );
}
