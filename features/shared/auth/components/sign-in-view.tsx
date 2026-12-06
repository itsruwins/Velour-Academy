import Link from "next/link";
import { Suspense } from "react";
import { Mascot } from "@/features/shared/brand/components/mascot";
import { Wordmark } from "@/features/shared/brand/components/wordmark";
import { DitherRamp } from "@/features/shared/ui/dither";
import { ThemeToggle } from "@/features/shared/ui/theme-toggle";
import { DetailList, DetailRow } from "@/features/shared/ui/panel";
import { StateNotice } from "@/features/shared/ui/state-notice";
import { parseSignInError, safeNextPath, SIGN_IN_ERRORS } from "../model";
import { SignInForm } from "./sign-in-form";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export function SignInView({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="px-4 sm:px-8">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between border-b border-line">
          <Link href="/" aria-label="Velour home" className="rounded-sm">
            <Wordmark />
          </Link>
          <ThemeToggle className="-mr-2" />
        </div>
      </header>

      <main id="main" className="flex flex-1 flex-col overflow-x-clip">
        <div className="w-full px-4 sm:px-8">
          <div className="mx-auto max-w-6xl pt-12 sm:pt-20">
            <div className="max-w-[36rem]">
              <h1 className="font-display text-display-lg sm:text-display-xl">
                Sign in
              </h1>
              <p className="mt-6 text-lg text-ink-2">
                Velour uses your Discord account. There&rsquo;s no password to
                remember.
              </p>

              {/* The error and the return path come from the URL, so they render at request time. */}
              <Suspense fallback={<SignInForm className="mt-10" />}>
                <SignInPanel searchParams={searchParams} />
              </Suspense>

              <DetailList className="mt-12 border-y border-line">
                <DetailRow label="From Discord">
                  Your Discord ID, username, avatar and email address.
                </DetailRow>
                <DetailRow label="Next">
                  You link the broker account you opened through Velour, then
                  land on your dashboard.
                </DetailRow>
              </DetailList>
            </div>
          </div>
        </div>
        {/* In normal flow at the bottom, so content always pushes it down instead of sitting under it. */}
        <div
          aria-hidden="true"
          className="relative mt-auto h-52 shrink-0 pt-16"
        >
          <DitherRamp
            dense="bottom"
            steps={3}
            className="absolute inset-x-0 bottom-0 h-20 text-ink"
          />
          <div className="mx-auto h-full max-w-6xl px-4 sm:px-8">
            <div className="relative h-full">
              <Mascot
                size={128}
                blink
                className="absolute bottom-[4.25rem] right-0"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

async function SignInPanel({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const error = parseSignInError(params.error);
  const next = safeNextPath(params.next);

  return (
    <div className="mt-10 grid gap-6">
      {error ? (
        <StateNotice
          kind={
            error === "disabled" ||
            error === "unverified" ||
            error === "unlinked"
              ? "locked"
              : "error"
          }
          title={SIGN_IN_ERRORS[error].title}
          live
        >
          {SIGN_IN_ERRORS[error].body}
        </StateNotice>
      ) : null}
      {error === "disabled" ? null : <SignInForm next={next} />}
    </div>
  );
}
