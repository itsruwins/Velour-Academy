import { CircleAlert } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Label({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      className={cn("text-sm font-medium text-ink", className)}
      {...props}
    />
  );
}

const controlBase = [
  "w-full rounded-md border border-line-strong bg-surface px-3.5 text-base text-ink",
  "placeholder:text-muted",
  "transition-[border-color,box-shadow] duration-150 ease-out-expo",
  "hover:border-ink/40",
  "focus-visible:border-ink focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink)]",
  "disabled:cursor-not-allowed disabled:bg-raised disabled:text-muted",
  "aria-invalid:border-danger aria-invalid:shadow-[0_0_0_1px_var(--danger)]",
];

export function Input({
  className,
  type = "text",
  ...props
}: ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(controlBase, "h-12", className)}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(controlBase, "min-h-28 py-3", className)}
      {...props}
    />
  );
}

type FieldProps = {
  /** id of the control inside; used to wire the label, hint and error. */
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  /** Shown under the control after submit. Name the field and say what to type. */
  error?: ReactNode;
  className?: string;
  children: ReactNode;
};

/**
 * Label above, control, then hint or error below. The control itself must set
 * `id`, `aria-describedby={describedBy(id, hint, error)}` and `aria-invalid`.
 */
export function Field({
  id,
  label,
  hint,
  error,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn("grid gap-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          className="flex items-start gap-1.5 text-sm font-medium text-danger"
        >
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** The aria-describedby value that matches what <Field> renders. */
export function describedBy(id: string, hint?: ReactNode, error?: ReactNode) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}
