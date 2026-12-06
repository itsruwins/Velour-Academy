import { MemberPageSkeleton } from "@/features/app/shell/components/member-shell";

/** Shown while a member page loads, including when switching tabs. */
export default function MemberLoading() {
  return <MemberPageSkeleton />;
}
