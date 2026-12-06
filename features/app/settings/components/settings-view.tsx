import Image from "next/image";
import type { CurrentUser } from "@/features/shared/auth/model";
import { Mascot } from "@/features/shared/brand/components/mascot";
import { Badge } from "@/features/shared/ui/badge";
import { PageHeading } from "@/features/shared/ui/page-heading";
import { DetailList, DetailRow } from "@/features/shared/ui/panel";
import { DisplayNameForm } from "./display-name-form";

// Velour's members and payments are in the Philippines (PayMongo, PHP).
const memberSinceFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "Asia/Manila",
});

export function SettingsView({ user }: { user: CurrentUser }) {
  return (
    <div className="grid gap-12 sm:gap-16">
      <PageHeading title="Settings" />

      <section aria-labelledby="profile-title" className="grid gap-6">
        <h2 id="profile-title" className="text-xl font-semibold">
          Profile
        </h2>
        <DisplayNameForm current={user.displayName} />
      </section>

      <section aria-labelledby="discord-title" className="grid gap-4">
        <div>
          <h2 id="discord-title" className="text-xl font-semibold">
            Discord account
          </h2>
          <p className="mt-2 text-ink-2">
            Velour updates these from Discord each time you sign in.
          </p>
        </div>
        <DetailList className="border-y border-line">
          <DetailRow label="Discord" className="sm:items-center">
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
              {user.discordUsername ?? "Not shared by Discord"}
            </span>
          </DetailRow>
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
      </section>
    </div>
  );
}
