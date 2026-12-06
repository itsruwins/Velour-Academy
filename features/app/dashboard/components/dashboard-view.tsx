import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { SignOutForm } from "@/features/shared/auth/components/sign-out-form";
import { requireMember } from "@/features/shared/auth/data";
import { Mascot } from "@/features/shared/brand/components/mascot";
import { Wordmark } from "@/features/shared/brand/components/wordmark";
import { Badge } from "@/features/shared/ui/badge";
import {
  DetailList,
  DetailRow,
  Panel,
  PanelBody,
  PanelHeader,
} from "@/features/shared/ui/panel";
import { Skeleton } from "@/features/shared/ui/skeleton";
import { StateNotice } from "@/features/shared/ui/state-notice";

// Velour's members and payments are in the Philippines (PayMongo, PHP).
const memberSinceFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "Asia/Manila",
});

/**
 * First signed-in page, so Discord sign-in can be tested end to end.
 * Phase 5 replaces the header with the app shell and grows this into the dashboard.
 */
export function DashboardView() {
  return (
    <div className="min-h-dvh">
      <header className="px-4 sm:px-8">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 border-b border-line">
          <Link
            href="/dashboard"
            aria-label="Velour dashboard"
            className="rounded-sm"
          >
            <Wordmark />
          </Link>
          <SignOutForm />
        </div>
      </header>

      <main id="main" className="px-4 pb-24 sm:px-8">
        <div className="mx-auto max-w-6xl pt-12 sm:pt-16">
          {/* Reads the session, so it streams in behind the static header. */}
          <Suspense fallback={<DashboardSkeleton />}>
            <DashboardContent />
          </Suspense>
        </div>
      </main>
    </div>
  );
}

async function DashboardContent() {
  const user = await requireMember("/dashboard");

  return (
    <div className="grid gap-10">
      <h1 className="text-3xl font-semibold sm:text-4xl">
        Hello, {user.displayName}
      </h1>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <Panel aria-labelledby="account-title">
          <PanelHeader
            title={<span id="account-title">Your account</span>}
            description="From your Discord sign-in."
          />
          <PanelBody className="py-1">
            <DetailList>
              <DetailRow label="Discord">
                <span className="inline-flex items-center gap-3">
                  {user.avatarUrl ? (
                    <Image
                      src={user.avatarUrl}
                      alt=""
                      width={32}
                      height={32}
                      className="size-8 rounded-md border border-line"
                    />
                  ) : (
                    <span className="grid size-8 place-items-center rounded-md border border-line bg-raised">
                      <Mascot size={16} />
                    </span>
                  )}
                  {user.discordUsername ?? "Not shared yet"}
                </span>
              </DetailRow>
              <DetailRow label="Display name">{user.displayName}</DetailRow>
              <DetailRow label="Role">
                <Badge tone={user.role === "admin" ? "solid" : "outline"}>
                  {user.role === "admin" ? "Admin" : "Member"}
                </Badge>
              </DetailRow>
              <DetailRow label="Member since">
                <time dateTime={user.memberSince} className="tabular-nums">
                  {memberSinceFormat.format(new Date(user.memberSince))}
                </time>
              </DetailRow>
            </DetailList>
          </PanelBody>
        </Panel>

        <StateNotice kind="locked" title="Broker linking isn't open yet">
          You&rsquo;ll link your Bitunix, Errante or FPG account here to open
          the library.
        </StateNotice>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div
      className="grid gap-10"
      aria-busy="true"
      aria-label="Loading your dashboard"
    >
      <Skeleton className="h-10 w-72" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Skeleton className="h-72" />
        <Skeleton className="h-40" />
      </div>
    </div>
  );
}
