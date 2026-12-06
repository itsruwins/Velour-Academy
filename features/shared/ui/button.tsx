import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { PixelSpinner } from "./pixel-spinner";

/**
 * One button pair for the whole product: primary (the single filled action in
 * a view) and secondary. `quiet` is for toolbar and icon buttons only.
 * Feedback lands on pointer-down (active:), not on release.
 */
export const buttonVariants = cva(
  [
    "relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap",
    "rounded-md font-medium",
    "transition-[background-color,border-color,color,transform] duration-150 ease-out-expo",
    "active:scale-[0.97] active:duration-75",
    // A busy button keeps full contrast; only a truly disabled one fades.
    "disabled:pointer-events-none disabled:not-aria-busy:opacity-45",
    "aria-busy:cursor-progress",
    "[&_svg:not([data-keep-size])]:size-[1.125em]",
  ],
  {
    variants: {
      variant: {
        primary: "bg-action text-action-ink hover:bg-action/85",
        secondary:
          "border border-line-strong bg-surface text-ink hover:border-ink/40 hover:bg-raised",
        quiet: "text-ink-2 hover:bg-raised hover:text-ink",
        // An action that exists but is not open yet. Waiting looks like dither plus
        // words (never a faded slab), so the label keeps full contrast. Use with
        // `disabled` and an aria-describedby note that says when it opens.
        pending:
          "isolate border border-line-strong text-ink disabled:not-aria-busy:opacity-100 disabled:cursor-not-allowed",
      },
      size: {
        md: "h-11 px-6 text-base",
        sm: "h-9 px-3.5 text-sm",
        icon: "size-11",
        "icon-sm": "size-9",
      },
      block: {
        true: "w-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Shows a busy state, keeps the label width, and blocks repeat submits. */
    loading?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  block,
  loading = false,
  disabled,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size, block }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {variant === "pending" ? (
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 rounded-[inherit] bg-ink/20 [mask-image:var(--dither-4)] [mask-size:calc(var(--px)*4)]"
        />
      ) : null}
      {loading ? (
        <>
          <span className="invisible inline-flex items-center gap-2">
            {children}
          </span>
          <span className="absolute inset-0 grid place-items-center">
            <PixelSpinner size={15} />
          </span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
