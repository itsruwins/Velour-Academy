import Image from "next/image";
import type { CurrentUser } from "@/features/shared/auth/model";
import { Mascot } from "@/features/shared/brand/components/mascot";
import { Badge } from "@/features/shared/ui/badge";
import { PageHeading } from "@/features/shared/ui/page-heading";
import { LedgerItem } from "@/features/shared/ui/ledger";
import { DetailList, DetailRow } from "@/features/shared/ui/panel";
import { DisplayNameForm } from "./display-name-form";

// Velour's members and payments are in the Philippines (PayMongo, PHP).
const memberSinceFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "Asia/Manila",
});

export function SettingsView({ user }: { user: CurrentUser }) {
  return (
    <div className="grid gap-12">
      <PageHeading title="Settings" />

      <div className="border-b border-line">
        <LedgerItem id="profile" title="Profile">
          <DisplayNameForm current={user.displayName} />
        </LedgerItem>

        <LedgerItem
          id="discord"
          title="Discord"
          aside="Velour updates these from Discord each time you sign in."
        >
          <DetailList className="max-w-[40rem] border-y border-line">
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
        </LedgerItem>
      </div>
    </div>
  );
}
