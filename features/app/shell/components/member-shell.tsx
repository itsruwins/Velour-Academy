import Link from "next/link";
import { Suspense, type ComponentProps, type ReactNode } from "react";
import { SignOutForm } from "@/features/shared/auth/components/sign-out-form";
import { getCurrentUser } from "@/features/shared/auth/data";
import { Wordmark } from "@/features/shared/brand/components/wordmark";
import { Skeleton } from "@/features/shared/ui/skeleton";
import { ThemeToggle } from "@/features/shared/ui/theme-toggle";
import { MemberTabs } from "./member-tabs";

/**
 * The landing's header and wide column for every signed-in page: wordmark with
 * the section links beside it (a scrolling row on phones), then the page. It only reads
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
        <div className="mx-auto max-w-6xl">
          <div className="flex h-16 items-center gap-6 sm:h-18 lg:gap-8">
            <Link
              href="/dashboard"
              aria-label="Velour dashboard"
              className="rounded-sm"
            >
              <Wordmark />
            </Link>
            <Suspense
              fallback={
                <MemberTabs variant="inline" className="hidden md:block" />
              }
            >
              <MemberTabsForRole variant="inline" className="hidden md:block" />
            </Suspense>
            <div className="ml-auto flex items-center gap-4">
              <Suspense fallback={null}>
                <MemberHandle />
              </Suspense>
              <ThemeToggle className="-mr-2" />
              <SignOutForm />
            </div>
          </div>
          <Suspense fallback={<MemberTabs className="md:hidden" />}>
            <MemberTabsForRole className="md:hidden" />
          </Suspense>
        </div>
      </header>

      <main id="main" className="px-4 pb-24 sm:px-8">
        <div className="mx-auto max-w-6xl pt-10 sm:pt-14">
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
    <span className="hidden max-w-48 truncate text-sm text-muted lg:block">
      {user.discordUsername ? `@${user.discordUsername}` : user.displayName}
    </span>
  );
}

async function MemberTabsForRole(
  props: Omit<ComponentProps<typeof MemberTabs>, "admin">,
) {
  const user = await getCurrentUser();
  return <MemberTabs admin={user?.role === "admin"} {...props} />;
}

/** Shaped like the dashboard: greeting and lead beside the membership sheet, then rows. Also used by loading.tsx. */
export function MemberPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <div className="grid gap-16 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center lg:gap-16">
        <div className="grid gap-4">
          <Skeleton className="h-14 w-full max-w-[32rem]" />
          <Skeleton className="h-14 w-3/4 max-w-[24rem]" />
          <Skeleton className="mt-4 h-5 w-full max-w-[30rem]" />
          <Skeleton className="mt-6 h-11 w-40" />
        </div>
        <Skeleton className="mx-auto h-72 w-full max-w-[30rem] rounded-xl lg:mx-0" />
      </div>
      <div className="grid gap-6 border-t border-line py-12 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-12">
        <Skeleton className="h-9 w-48" />
        <div className="divide-y divide-line border-y border-line">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="grid gap-3 py-5 sm:grid-cols-[8rem_minmax(0,1fr)_6rem] sm:items-center sm:gap-6"
            >
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-full max-w-72" />
              <Skeleton className="h-6 w-20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
