import { createFileRoute } from "@tanstack/react-router";
import { FrameworkPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/framework")({
  head: () =>
    pageHead(
      "Khung năng lực",
      "Hai chiều Life Skills và Human Development trong một hệ thống giáo dục kết nối.",
    ),
  component: FrameworkPage,
});
