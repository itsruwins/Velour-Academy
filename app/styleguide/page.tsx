import type { Metadata } from "next";
import { StyleguideView } from "@/features/shared/styleguide/components/styleguide-view";

// Internal review route for the design foundation. Remove or protect before launch (Phase 10).
export const metadata: Metadata = {
  title: "Foundation",
  robots: { index: false, follow: false },
};

export default function StyleguidePage() {
  return <StyleguideView />;
}
