import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { SignOutForm } from "@/features/shared/auth/components/sign-out-form";
import { getCurrentUser } from "@/features/shared/auth/data";
import { Wordmark } from "@/features/shared/brand/components/wordmark";
import { Skeleton } from "@/features/shared/ui/skeleton";
import { ThemeToggle } from "@/features/shared/ui/theme-toggle";
import { MemberTabs } from "./member-tabs";

/**
 * Header, tabs and one centred column for every signed-in page. It only reads
 * the member to label the header; each page still checks access itself, because
 * layouts don't re-render on navigation.
 */
export function MemberShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <a
        href="#main"
        className="sr-only rounded-md bg-ink px-4 py-2 text-sm font-medium text-canvas focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10"
      >
        Skip to content
      </a>

      <header className="px-4 sm:px-8">
        <div className="mx-auto max-w-[56rem]">
          <div className="flex h-16 items-center gap-4 sm:h-20 sm:gap-6">
            <Link
              href="/dashboard"
              aria-label="Velour dashboard"
              className="mr-auto rounded-sm"
            >
              <Wordmark />
            </Link>
            <Suspense fallback={null}>
              <MemberHandle />
            </Suspense>
            <ThemeToggle className="-mr-2 sm:-mr-4" />
            <SignOutForm />
          </div>
          <Suspense fallback={<MemberTabs />}>
            <MemberTabsForRole />
          </Suspense>
        </div>
      </header>

      <main id="main" className="px-4 pb-24 sm:px-8">
        <div className="mx-auto max-w-[56rem] pt-10 sm:pt-14">
          <Suspense fallback={<MemberPageSkeleton />}>{children}</Suspense>
        </div>
      </main>
    </div>
  );
}

async function MemberHandle() {
  const user = await getCurrentUser();
  if (!user) return null;
  return (
    <span className="hidden max-w-48 truncate text-sm text-muted sm:block">
      {user.discordUsername ? `@${user.discordUsername}` : user.displayName}
    </span>
  );
}

async function MemberTabsForRole() {
  const user = await getCurrentUser();
  return <MemberTabs admin={user?.role === "admin"} />;
}

/** Shaped like the dashboard: cat and greeting, then three ruled rows. Also used by loading.tsx. */
export function MemberPageSkeleton() {
  return (
    <div
      className="grid gap-10 sm:gap-12"
      aria-busy="true"
      aria-label="Loading"
    >
      <div className="flex items-center gap-5">
        <Skeleton className="size-16 shrink-0" />
        <div className="grid flex-1 gap-3">
          <Skeleton className="h-9 w-full max-w-80" />
          <Skeleton className="h-4 w-56" />
        </div>
      </div>
      <div className="divide-y divide-line border-y border-line">
        {[0, 1, 2].map((row) => (
          <div
            key={row}
            className="grid gap-3 py-5 sm:grid-cols-[10rem_minmax(0,1fr)_6rem] sm:items-center sm:gap-6"
          >
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-full max-w-72" />
            <Skeleton className="h-6 w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}
