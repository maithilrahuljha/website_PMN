import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { COMING_SOON_PAGES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Eligibility",
  alternates: { canonical: "/eligibility" },
  description:
    "Complete DG Shipping medical, eyesight, age, and academic qualifications for every maritime stream.",
};

export default function EligibilityPage() {
  return <ComingSoon {...COMING_SOON_PAGES.eligibility} />;
}
