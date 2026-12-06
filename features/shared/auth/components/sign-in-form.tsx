import { PixelArrowRight } from "@/features/shared/ui/pixel-icon";
import { cn } from "@/lib/utils";
import { signInWithDiscord } from "../actions";
import { DEFAULT_AFTER_SIGN_IN } from "../model";
import { SubmitButton } from "./submit-button";

type SignInFormProps = {
  /** Where to land after sign-in. Checked again on the server. */
  next?: string;
  /** Optional note beside the button, wired to it for screen readers. */
  note?: { id: string; text: string };
  className?: string;
};

export function SignInForm({
  next = DEFAULT_AFTER_SIGN_IN,
  note,
  className,
}: SignInFormProps) {
  return (
    <form
      action={signInWithDiscord}
      className={cn("flex flex-wrap items-center gap-x-4 gap-y-2", className)}
    >
      <input type="hidden" name="next" value={next} />
      <SubmitButton aria-describedby={note?.id}>
        Sign in with Discord
        <PixelArrowRight />
      </SubmitButton>
      {note ? (
        <p id={note.id} className="text-sm text-muted">
          {note.text}
        </p>
      ) : null}
    </form>
  );
}
