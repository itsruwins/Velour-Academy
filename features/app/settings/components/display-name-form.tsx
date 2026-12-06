"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";
import { SubmitButton } from "@/features/shared/auth/components/submit-button";
import { describedBy, Field, Input } from "@/features/shared/ui/field";
import { updateDisplayName } from "../actions";
import type { DisplayNameState } from "../model";
import { DISPLAY_NAME_MAX, DISPLAY_NAME_MIN } from "../validation";

const initial: DisplayNameState = { status: "idle" };
const hint = `How Velour greets you. ${DISPLAY_NAME_MIN} to ${DISPLAY_NAME_MAX} characters.`;

export function DisplayNameForm({ current }: { current: string }) {
  const [state, action] = useActionState(updateDisplayName, initial);
  // Only a problem with what was typed marks the field; save and session problems sit by the button.
  const fieldError = state.status === "invalid" ? state.message : undefined;

  return (
    <form action={action} className="grid max-w-[28rem] gap-5">
      <Field
        id="display-name"
        label="Display name"
        hint={hint}
        error={fieldError}
      >
        <Input
          id="display-name"
          name="displayName"
          // After a save React resets the form to this value, so it follows the saved name.
          defaultValue={state.value ?? current}
          autoComplete="nickname"
          maxLength={64}
          required
          aria-invalid={fieldError ? true : undefined}
          aria-describedby={describedBy("display-name", hint, fieldError)}
        />
      </Field>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <SubmitButton>Save display name</SubmitButton>
        <div role="status" className="text-sm">
          {state.status === "saved" ? (
            <p className="flex items-center gap-1.5 text-ink-2">
              <CircleCheck aria-hidden="true" className="size-4" />
              Saved
            </p>
          ) : null}
        </div>
        <div role="alert" className="text-sm">
          {state.status === "error" ? (
            <FormProblem>{state.message}</FormProblem>
          ) : null}
          {state.status === "signed-out" ? (
            <FormProblem>
              Your session ended.{" "}
              <Link
                href="/sign-in?next=%2Fsettings"
                className="underline underline-offset-4"
              >
                Sign in again
              </Link>{" "}
              to save.
            </FormProblem>
          ) : null}
        </div>
      </div>
    </form>
  );
}

function FormProblem({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-1.5 font-medium text-danger">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
