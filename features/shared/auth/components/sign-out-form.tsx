import { signOut } from "../actions";
import { SubmitButton } from "./submit-button";

export function SignOutForm() {
  return (
    <form action={signOut}>
      <SubmitButton variant="secondary" size="sm">
        Sign out
      </SubmitButton>
    </form>
  );
}
