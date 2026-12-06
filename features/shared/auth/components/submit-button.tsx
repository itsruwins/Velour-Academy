"use client";

import type { ComponentProps } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/features/shared/ui/button";

/** A submit button that shows the busy state while its form's action runs. */
export function SubmitButton(
  props: Omit<ComponentProps<typeof Button>, "type" | "loading">,
) {
  const { pending } = useFormStatus();
  return <Button type="submit" loading={pending} {...props} />;
}
