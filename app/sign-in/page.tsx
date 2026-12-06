import type { Metadata } from "next";
import { SignInView } from "@/features/shared/auth/components/sign-in-view";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return <SignInView searchParams={searchParams} />;
}
