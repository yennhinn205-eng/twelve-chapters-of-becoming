import { createFileRoute } from "@tanstack/react-router";
import { CommunityPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/community")({
  head: () =>
    pageHead(
      "Cộng đồng học tập",
      "Định hướng cộng đồng học tập với sự tôn trọng, khác biệt và ranh giới cá nhân.",
    ),
  component: CommunityPage,
});
