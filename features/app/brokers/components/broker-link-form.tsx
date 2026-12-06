"use client";

import { CircleAlert } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";
import { SubmitButton } from "@/features/shared/auth/components/submit-button";
import { describedBy, Field, Input } from "@/features/shared/ui/field";
import { linkErrante, linkFpg } from "../actions";
import {
  BROKER_NAMES,
  type LinkableBroker,
  type LinkFormState,
} from "../model";
import { ACCOUNT_NAME_MAX } from "../validation";

const initial: LinkFormState = { status: "idle" };
const actions = { errante: linkErrante, fpg: linkFpg };

const nameHints: Record<LinkableBroker, string> = {
  errante: "Your full name, as it appears on your Errante account.",
  fpg: "The account name, as it appears on your FPG account.",
};

export function BrokerLinkForm({
  broker,
  returnTo = "/brokers",
}: {
  broker: LinkableBroker;
  /** Where "Sign in again" comes back to when the session has ended. */
  returnTo?: string;
}) {
  const [state, action] = useActionState(actions[broker], initial);
  const name = BROKER_NAMES[broker];
  const uidId = `${broker}-uid`;
  const nameId = `${broker}-account-name`;
  const values = "values" in state ? state.values : undefined;
  const uidError =
    state.status === "invalid" && state.field === "uid"
      ? state.message
      : undefined;
  const nameError =
    state.status === "invalid" && state.field === "accountName"
      ? state.message
      : undefined;
  const uidHint = `Shown in your ${name} account profile.`;

  return (
    <form action={action} className="grid max-w-[28rem] gap-5">
      <Field id={uidId} label={`${name} UID`} hint={uidHint} error={uidError}>
        <Input
          id={uidId}
          name="uid"
          defaultValue={values?.uid}
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          maxLength={32}
          required
          className="font-mono tabular-nums"
          aria-invalid={uidError ? true : undefined}
          aria-describedby={describedBy(uidId, uidHint, uidError)}
        />
      </Field>
      <Field
        id={nameId}
        label="Account name"
        hint={nameHints[broker]}
        error={nameError}
      >
        <Input
          id={nameId}
          name="accountName"
          defaultValue={values?.accountName}
          autoComplete="name"
          maxLength={ACCOUNT_NAME_MAX}
          required
          aria-invalid={nameError ? true : undefined}
          aria-describedby={describedBy(nameId, nameHints[broker], nameError)}
        />
      </Field>
      <div className="grid gap-3">
        <div>
          <SubmitButton>Verify {name} account</SubmitButton>
        </div>
        <div role="alert" className="text-sm">
          {state.status === "rejected" || state.status === "error" ? (
            <FormProblem>{state.message}</FormProblem>
          ) : null}
          {state.status === "rejected" && state.triesLeft ? (
            <p className="mt-2 pl-[1.375rem] text-ink-2">
              {state.triesLeft === 1
                ? "1 try left. After that you’ll be signed out."
                : `${state.triesLeft} tries left. After that you’ll be signed out.`}
            </p>
          ) : null}
          {state.status === "signed-out" ? (
            <FormProblem>
              Your session ended.{" "}
              <Link
                href={`/sign-in?next=${encodeURIComponent(returnTo)}`}
                className="underline underline-offset-4"
              >
                Sign in again
              </Link>{" "}
              to verify.
            </FormProblem>
          ) : null}
        </div>
      </div>
    </form>
  );
}

function FormProblem({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex max-w-[52ch] items-start gap-1.5 font-medium text-danger">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
