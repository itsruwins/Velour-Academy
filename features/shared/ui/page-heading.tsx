import type { ReactNode } from "react";

/** The h1 and one-line intro every member page opens with. */
export function PageHeading({
  title,
  children,
}: {
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div>
      <h1 className="font-display text-display-sm text-balance sm:text-display-md">
        {title}
      </h1>
      {children ? (
        <p className="mt-3 max-w-[40rem] text-lg text-ink-2">{children}</p>
      ) : null}
    </div>
  );
}
