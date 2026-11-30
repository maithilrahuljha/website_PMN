import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { COMING_SOON_PAGES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Maritime Updates",
  alternates: { canonical: "/updates" },
  description: "DG Shipping circulars, IMU notifications, and batch announcements — coming soon.",
};

export default function UpdatesPage() {
  return <ComingSoon {...COMING_SOON_PAGES.updates} />;
}
