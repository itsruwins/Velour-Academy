import { SignInForm } from "@/features/shared/auth/components/sign-in-form";

type SignInCtaProps = {
  /** Unique per page: the note beside the button. */
  noteId: string;
  className?: string;
};

/** The page's one primary action: Discord sign-in, then the dashboard. */
export function SignInCta({ noteId, className }: SignInCtaProps) {
  return (
    <SignInForm
      note={{ id: noteId, text: "No password. You confirm on Discord." }}
      className={className}
    />
  );
}
