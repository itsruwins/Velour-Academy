import type { Metadata } from "next";
import { LandingPage } from "@/features/public/landing/components/landing-page";

export const metadata: Metadata = {
  title: { absolute: "Velour · A trading community on Discord" },
};

export default function HomePage() {
  return <LandingPage />;
}
