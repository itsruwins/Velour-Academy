import { StateNotice } from "./state-notice";
import { PageHeading } from "./page-heading";

type PendingSectionProps = {
  title: string;
  intro: string;
  notice: { title: string; body: string };
};

/** A section that has its place in the navigation but isn't built yet. Says so plainly. */
export function PendingSection({ title, intro, notice }: PendingSectionProps) {
  return (
    <div className="grid gap-10">
      <PageHeading title={title}>{intro}</PageHeading>
      <StateNotice kind="locked" title={notice.title} className="max-w-[40rem]">
        {notice.body}
      </StateNotice>
    </div>
  );
}
