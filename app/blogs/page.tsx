import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { COMING_SOON_PAGES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blogs",
  alternates: { canonical: "/blogs" },
  description: "Career guides, IMU-CET strategies, and life at sea — coming soon.",
};

export default function BlogsPage() {
  return <ComingSoon {...COMING_SOON_PAGES.blogs} />;
}
