import { Button } from "@/features/shared/ui/button";
import { PixelArrowRight } from "@/features/shared/ui/pixel-icon";
import { cn } from "@/lib/utils";

type SignInCtaProps = {
  /** Unique per page: the note that explains why the button is not live yet. */
  noteId: string;
  className?: string;
};

/**
 * The page's one primary action. Discord sign-in is wired up in Phase 4; until
 * then the button is disabled and says so, rather than looking live and doing nothing.
 */
export function SignInCta({ noteId, className }: SignInCtaProps) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-x-4 gap-y-2", className)}
    >
      <Button variant="pending" disabled aria-describedby={noteId}>
        Sign in with Discord
        <PixelArrowRight />
      </Button>
      <p id={noteId} className="text-sm text-muted">
        Sign-in opens soon.
      </p>
    </div>
  );
}
